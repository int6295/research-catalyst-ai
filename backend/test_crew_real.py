
import requests
import json
import time

def test_crew():
    print("--- Testing Autonomous Crew ---")
    start = time.time()
    try:
        # Topic is "AI" to keep it simple
        response = requests.post(
            "http://localhost:8000/api/crew/synthesize",
            json={"topic": "AI"},
            timeout=120 # Crew usually takes a minute
        )
        duration = time.time() - start
        print(f"Time taken: {duration:.2f}s")
        print(f"Status: {response.status_code}")
        if response.status_code == 200:
            print("Response:", response.json().get("result")[:500] + "...")
            return True
        else:
            print("Error Response:", response.text)
            return False
    except Exception as e:
        print(f"Connection Error: {e}")
        return False

if __name__ == "__main__":
    test_crew()
