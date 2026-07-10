from src.vectordb.chroma import (
    get_retriever
)

retriever = get_retriever()


def retrieve(state):

    print("---RETRIEVE---")

    question = state["question"]

    documents = retriever.invoke(
        question
    )

    retrieved_sources = []

    for doc in documents:

        source = doc.metadata.get(
            "source",
            "unknown"
        )

        if source not in retrieved_sources:
            retrieved_sources.append(source)

    return {
        "question": question,
        "documents": documents,
        "retrieved_sources": retrieved_sources
    }