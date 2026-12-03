import os
from dotenv import load_dotenv
from groq import Groq


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dotenv_path = os.path.join(BASE_DIR, ".env")
load_dotenv(dotenv_path=dotenv_path, override=True)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")

if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY is missing in .env file.")

client = Groq(api_key=GROQ_API_KEY, timeout=15.0)


def summarize_overview(text):
    clean_text = str(text).strip()
    if not clean_text:
        return ""

    try:
        response = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {
                    "role": "system",
                    "content": "Summarize the provided movie overview in 2 to 3 concise sentences. Return only the summary text."
                },
                {
                    "role": "user",
                    "content": clean_text
                }
            ],
            temperature=0.3,
            max_completion_tokens=160
        )
        summary = response.choices[0].message.content
        return summary.strip() if summary else clean_text[:250]
    except Exception:
        return "Unable to summarize overview right now. Please try again."
