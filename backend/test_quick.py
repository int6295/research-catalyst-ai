import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from dotenv import load_dotenv

load_dotenv(override=True)
import google.generativeai as genai

key = os.getenv("GEMINI_API_KEY", "")
genai.configure(api_key=key)

with open("test_out.txt", "w", encoding="utf-8") as f:
    f.write(f"Testing with key ending in: {key[-4:] if len(key) >= 4 else 'empty'}\n")
    try:
        model = genai.GenerativeModel("gemini-2.0-flash")
        r = model.generate_content("Say hi in 3 words")
        f.write("\nSUCCESS! AI RESPONSE:\n")
        f.write(r.text.strip())
    except Exception as e:
        err_str = str(e)
        if "429" in err_str:
            f.write("\nRATE_LIMITED\n")
            f.write(err_str)
        else:
            f.write("\nERROR\n")
            f.write(err_str)
