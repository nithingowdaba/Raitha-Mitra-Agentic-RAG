from dotenv import load_dotenv

from langchain_groq import ChatGroq
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()

# -----------------------------
# Final Answer Generation
# -----------------------------

generation_llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    temperature=0
)

# -----------------------------
# Router + Graders
# -----------------------------

groq_llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    temperature=0
)