
import os
import sys
from dotenv import load_dotenv

# Add current dir to path
sys.path.append(os.getcwd())

load_dotenv()

def test_imports():
    print("--- Testing Imports ---")
    try:
        import fastapi
        print("✅ fastapi")
        import langchain
        print("✅ langchain")
        import langchain_google_genai
        print("✅ langchain_google_genai")
        import langchain_huggingface
        print("✅ langchain_huggingface")
        import langchain_chroma
        print("✅ langchain_chroma")
        import groq
        print("✅ groq")
        import crewai
        print("✅ crewai")
    except Exception as e:
        print(f"❌ Error: {e}")

def test_embeddings():
    print("\n--- Testing Embeddings ---")
    from app.config import settings
    from app.routers.rag import get_embeddings
    
    print(f"GEMINI_API_KEY set: {'Yes' if settings.GEMINI_API_KEY else 'No'}")
    
    try:
        print("Initializing embeddings model...")
        emb = get_embeddings()
        print(f"✅ Created {type(emb).__name__}")
        
        # Test a small embedding
        print("Testing a small embedding...")
        res = emb.embed_query("hello world")
        print(f"✅ Success! Embedding size: {len(res)}")
    except Exception as e:
        print(f"❌ Embedding Error: {e}")

if __name__ == "__main__":
    test_imports()
    test_embeddings()
