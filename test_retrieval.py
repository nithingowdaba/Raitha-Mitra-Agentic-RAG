from src.vectordb.chroma import get_retriever

retriever = get_retriever()

query = "What is PM Kisan Scheme?"

docs = retriever.invoke(query)

print(f"\nRetrieved {len(docs)} chunks\n")

for i, doc in enumerate(docs, start=1):

    print("=" * 70)

    print(f"Chunk {i}")

    print(doc.metadata)

    print()

    print(doc.page_content[:500])