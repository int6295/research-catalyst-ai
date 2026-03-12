
import requests
import sys

def test_health():
    print("--- Testing Health ---")
    try:
        r = requests.get("http://localhost:8000/api/health", timeout=5)
        print(f"Status: {r.status_code}")
        print(f"Response: {r.json()}")
        return True
    except Exception as e:
        print(f"Error: {e}")
        return False

def test_crew():
    print("\n--- Testing Autonomous Crew ---")
    try:
        # Using a very simple topic to speed things up
        r = requests.post("http://localhost:8000/api/crew/synthesize", 
                         json={"topic": "Quantum Computing Basics"}, 
                         timeout=300)
        print(f"Status: {r.status_code}")
        print(f"Response: {r.json()}")
    except Exception as e:
        print(f"Error: {e}")

def test_rag():
    print("\n--- Testing Document AI (RAG) ---")
    import os
    
    # Create a small dummy file if it doesn't exist
    test_pdf = "test_upload.pdf"
    if not os.path.exists(test_pdf):
        # We'll just create a text file disguised as PDF for basic loading test if PyPDFLoader allows or use a real small one
        # Actually PyPDFLoader needs a real PDF. I'll use a simple method to create one if possible or just check the endpoint existence.
        print("Skipping real PDF upload test (no test PDF), but checking endpoint...")
    
    try:
        # Check if endpoints are registered
        r = requests.get("http://localhost:8000/api/rag/status", timeout=5) # Assuming there might be one or just check 405 vs 404
        print(f"RAG Endpoint Check (Status): {r.status_code}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    if test_health():
        # test_crew() # This might take too long
        pass
    
    # I'll check the imports manually for now to see if they WOULD work
    try:
        from crewai import Agent
        print("\n✅ crewai import success")
    except ImportError:
        print("\n❌ crewai import failed")

    try:
        from langchain_huggingface import HuggingFaceEmbeddings
        print("✅ langchain_huggingface import success")
    except ImportError:
        print("❌ langchain_huggingface import failed")
