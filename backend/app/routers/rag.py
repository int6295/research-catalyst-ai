import os
import shutil
import tempfile
from fastapi import APIRouter, File, UploadFile, HTTPException
from pydantic import BaseModel
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
# Try importing Chroma from the newer package first, then fallback
try:
    from langchain_chroma import Chroma
except ImportError:
    from langchain_community.vectorstores import Chroma
from langchain_core.prompts import PromptTemplate
from groq import AsyncGroq
from app.config import settings

router = APIRouter(prefix="/api/rag", tags=["Document AI"])

# Persistent directory for the vector database
CHROMA_PERSIST_DIR = os.path.join(os.getcwd(), "chroma_db")
embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

class QueryRequest(BaseModel):
    query: str

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
        
    # Save the uploaded file temporarily
    temp_dir = tempfile.mkdtemp()
    temp_file_path = os.path.join(temp_dir, file.filename)
    
    with open(temp_file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    try:
        # 1. Load the PDF
        loader = PyPDFLoader(temp_file_path)
        documents = loader.load()
        
        # 2. Split into chunks
        text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
        chunks = text_splitter.split_documents(documents)
        
        # 3. Store in VectorDB (ChromaDB)
        # Using a collection name helps avoid the 'default_tenant' error
        vectorstore = Chroma.from_documents(
            documents=chunks,
            embedding=embeddings,
            persist_directory=CHROMA_PERSIST_DIR,
            collection_name="research_catalyst"
        )
        
        return {"message": f"Successfully indexed {len(chunks)} chunks from {file.filename}.", "status": "success"}
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Failed to process document: {str(e)}")
    finally:
        # Cleanup temp file
        shutil.rmtree(temp_dir, ignore_errors=True)

@router.post("/query")
async def query_document(request: QueryRequest):
    if not settings.GROQ_API_KEY:
        raise HTTPException(status_code=500, detail="GROQ_API_KEY is not configured.")
        
    try:
        # 1. Load the existing Vector DB
        if not os.path.exists(CHROMA_PERSIST_DIR):
            return {"answer": "No documents have been uploaded yet. Please upload a PDF first."}
            
        vectorstore = Chroma(
            persist_directory=CHROMA_PERSIST_DIR,
            embedding_function=embeddings,
            collection_name="research_catalyst"
        )
        
        # 2. Retrieve relevant chunks
        docs = vectorstore.similarity_search(request.query, k=3)
        context = "\n\n---\n\n".join([doc.page_content for doc in docs])
        
        if not context:
            return {"answer": "No relevant context found in the uploaded documents."}
            
        # 3. Generate Answer using Groq Llama 3
        system_prompt = (
            "You are an expert AI research assistant. You MUST answer the user's question based strictly on the context provided below. "
            "If the answer is not contained within the context, explicitly state 'I cannot find the answer in the uploaded documents.' "
            "Do not hallucinate external information.\n\n"
            "CONTEXT FROM UPLOADED DOCUMENTS:\n"
            f"{context}"
        )
        
        client = AsyncGroq(api_key=settings.GROQ_API_KEY)
        response = await client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": request.query}
            ],
            model="llama-3.3-70b-versatile",
            temperature=0.3
        )
        
        answer = response.choices[0].message.content
        
        return {
            "query": request.query,
            "answer": answer,
            "sources_used": len(docs)
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
