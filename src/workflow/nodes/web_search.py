from tavily import TavilyClient

import os

from dotenv import load_dotenv

load_dotenv()

client = TavilyClient(
    api_key=os.getenv("TAVILY_API_KEY")
)


def web_search(state):

    print("---WEB SEARCH---")

    question = state["question"]

    result = client.search(
        query=question,
        max_results=5
    )

    web_results = []

    for r in result["results"]:

        web_results.append(
            r["content"]
        )

    return {
        "question": question,
        "documents": web_results
    }