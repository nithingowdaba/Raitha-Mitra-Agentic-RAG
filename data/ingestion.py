import os

from langchain_community.document_loaders import TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma


# -----------------------------
# Paths
# -----------------------------

DOCUMENTS_PATH = "documents"
CHROMA_PATH = "chroma_db"


# -----------------------------
# Load Documents
# -----------------------------

def load_documents():

    documents = []

    for filename in os.listdir(DOCUMENTS_PATH):

        if filename.endswith(".txt"):

            file_path = os.path.join(
                DOCUMENTS_PATH,
                filename
            )

            print(f"Loading: {filename}")

            loader = TextLoader(
                file_path,
                encoding="utf-8"
            )

            docs = loader.load()

            for doc in docs:
                doc.metadata["source"] = filename

            documents.extend(docs)

    return documents


# -----------------------------
# Split Documents
# -----------------------------

def split_documents(documents):

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200,
        length_function=len
    )

    chunks = splitter.split_documents(
        documents
    )

    return chunks


# -----------------------------
# Embedding Model
# -----------------------------

def get_embeddings():

    return HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )


# -----------------------------
# Create Chroma Vector Store
# -----------------------------

def create_vector_store(chunks):

    embeddings = get_embeddings()

    Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory=CHROMA_PATH
    )

    print(
        f"\nSuccessfully stored "
        f"{len(chunks)} chunks in ChromaDB"
    )


# -----------------------------
# Main
# -----------------------------

if __name__ == "__main__":

    print("\nLoading documents...")

    documents = load_documents()

    print(
        f"\nLoaded {len(documents)} documents"
    )

    print("\nSplitting documents...")

    chunks = split_documents(
        documents
    )

    print(
        f"Created {len(chunks)} chunks"
    )

    print(
        "\nCreating vector database..."
    )

    create_vector_store(
        chunks
    )

    print(
        "\nVector database created successfully!"
    )