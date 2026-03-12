
from reportlab.pdfgen import canvas
import requests
import os

def create_test_pdf(filename):
    c = canvas.Canvas(filename)
    c.drawString(100, 750, "Research Paper: Quantum Computing Trends")
    c.drawString(100, 730, "Author: AI Assistant")
    c.drawString(100, 700, "Abstract: This paper discusses the evolution of quantum processors.")
    c.drawString(100, 680, "The main challenge is decoherence in superconducting qubits.")
    c.save()
    print(f"Created {filename}")

def test_rag_upload():
    print("--- Testing RAG Upload ---")
    filename = "test_research.pdf"
    create_test_pdf(filename)
    
    try:
        with open(filename, 'rb') as f:
            files = {'file': (filename, f, 'application/pdf')}
            r = requests.post("http://localhost:8000/api/rag/upload", files=files)
            print(f"Upload Status: {r.status_code}")
            print(f"Response: {r.json()}")
            return r.status_code == 200
    except Exception as e:
        print(f"Upload Error: {e}")
        return False

def test_rag_query():
    print("\n--- Testing RAG Query ---")
    try:
        r = requests.post(
            "http://localhost:8000/api/rag/query",
            json={"query": "What is the main challenge discussed in the abstracted papers?"}
        )
        print(f"Query Status: {r.status_code}")
        if r.status_code == 200:
            print("Answer:", r.json().get("answer"))
            return True
        else:
            print("Error Response:", r.text)
            return False
    except Exception as e:
        print(f"Query Error: {e}")
        return False

if __name__ == "__main__":
    if test_rag_upload():
        test_rag_query()
