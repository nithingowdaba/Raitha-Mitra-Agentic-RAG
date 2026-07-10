# 🌾 Raitha Mitra — Agentic RAG System for Agricultural Scheme Recommendation

**Raitha Mitra** (ರೈತ ಮಿತ್ರ — _Farmer's Friend_) is an intelligent, agentic Retrieval-Augmented Generation (RAG) system that helps Indian farmers discover and understand government agricultural schemes tailored to their specific needs and profile. Built with **LangGraph**, **ChromaDB**, **Groq**, **Gemini**, and **Tavily**, the system uses a multi-step agentic workflow — routing, retrieval, grading, and generation — to deliver accurate, personalized, and actionable scheme recommendations.

---

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Knowledge Base](#-knowledge-base)
- [Agentic Workflow](#-agentic-workflow)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#1-backend-setup)
  - [Data Ingestion](#2-data-ingestion)
  - [Start the Backend Server](#3-start-the-backend-server)
  - [Frontend Setup](#4-frontend-setup)
- [Environment Variables](#-environment-variables)
- [Demo Questions](#-demo-questions)
- [Screenshots](#-screenshots)
- [License](#-license)

---

## ✨ Features

| Feature | Description |
|---|---|
| **Agentic RAG Workflow** | Multi-step pipeline using LangGraph — Router → Retriever → Grader → Generator |
| **Intelligent Query Routing** | Automatically routes queries to ChromaDB (knowledge base) or Tavily (web search) using Groq Llama 3.3 70B |
| **Document Grading** | Each retrieved document is evaluated for relevance before being passed to generation |
| **Hallucination Checking** | Validates that generated answers are grounded in retrieved sources |
| **Answer Quality Grading** | Ensures the final response adequately addresses the farmer's question |
| **Personalized Recommendations** | Takes farmer profile (land size, category, crop, district) into account for tailored advice |
| **Real-Time Streaming (SSE)** | Server-Sent Events stream each workflow step to the frontend in real-time |
| **Bilingual Support** | Full English and Kannada (ಕನ್ನಡ) language support across the entire UI and LLM responses |
| **Voice Input & Output** | Speech-to-text for voice queries and text-to-speech for reading out recommendations |
| **Income Planner** | AI-powered secondary income source recommender based on detailed farmer profiles |
| **17 Government Schemes** | Comprehensive knowledge base covering both Karnataka state and central government schemes |
| **Modern React Frontend** | Dashboard-style UI with Vite, React 19, real-time workflow visualization, and document source panel |
| **Dual Interfaces** | Streamlit app for quick prototyping + full React+FastAPI production frontend |

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React + Vite)                   │
│  ┌──────────┐  ┌──────────────┐  ┌────────────┐  ┌───────────┐  │
│  │ Farmer   │  │  Chat Area   │  │  Workflow   │  │  Sources  │  │
│  │ Profile  │  │  (Streaming) │  │  Panel      │  │  Panel    │  │
│  │ Sidebar  │  │              │  │  (SSE)      │  │           │  │
│  └──────────┘  └──────┬───────┘  └────────────┘  └───────────┘  │
│                       │                                          │
│  ┌────────────────────┴────────────────────────────────────────┐ │
│  │                    Income Planner Tab                        │ │
│  └─────────────────────────────────────────────────────────────┘ │
└───────────────────────────────┬──────────────────────────────────┘
                                │ HTTP / SSE
┌───────────────────────────────▼──────────────────────────────────┐
│                     BACKEND (FastAPI + Uvicorn)                   │
│                                                                   │
│  ┌─────────────────── LangGraph StateGraph ───────────────────┐  │
│  │                                                             │  │
│  │   ┌─────────┐    ┌──────────┐    ┌─────────┐    ┌───────┐  │  │
│  │   │ Router  │───▶│ Retrieve │───▶│ Grader  │───▶│ Gen.  │  │  │
│  │   │ (Groq)  │    │(ChromaDB)│    │ (Groq)  │    │(Gemini│  │  │
│  │   └────┬────┘    └──────────┘    └─────────┘    └───────┘  │  │
│  │        │                                                    │  │
│  │        │         ┌────────────┐                             │  │
│  │        └────────▶│ Web Search │─────────────────▶ Gen.     │  │
│  │                  │  (Tavily)  │                             │  │
│  │                  └────────────┘                             │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌──────────────────┐  ┌──────────────┐  ┌────────────────────┐  │
│  │  ChromaDB        │  │  HuggingFace │  │  Income Planner    │  │
│  │  Vector Store    │  │  Embeddings  │  │  (Gemini Direct)   │  │
│  └──────────────────┘  └──────────────┘  └────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Backend

| Technology | Purpose |
|---|---|
| **Python 3.10+** | Core backend language |
| **FastAPI** | REST API framework with streaming support |
| **Uvicorn** | ASGI server |
| **LangChain** | LLM orchestration framework |
| **LangGraph** | Agentic workflow as a stateful graph |
| **Groq (Llama 3.3 70B)** | Query routing, document grading, hallucination checking, answer grading |
| **Google Gemini 2.5 Flash** | Final answer generation |
| **ChromaDB** | Persistent vector database for document storage and retrieval |
| **HuggingFace Embeddings** | `sentence-transformers/all-MiniLM-L6-v2` for vectorizing documents |
| **Tavily** | Web search API for real-time information queries |
| **Streamlit** | Alternative UI for rapid prototyping (`app.py`) |

### Frontend

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 6** | Build tool and dev server |
| **Vanilla CSS** | Custom styling with glassmorphism and dark theme |
| **react-markdown** | Markdown rendering for LLM responses |
| **Web Speech API** | Browser-native speech-to-text and text-to-speech |
| **Server-Sent Events** | Real-time streaming of workflow steps |

---

## 📁 Project Structure

```
project/
│
├── app.py                          # Streamlit UI (alternative interface)
├── server.py                       # FastAPI backend server
├── requirements.txt                # Python dependencies
├── .env                            # API keys (GROQ, GOOGLE, TAVILY)
├── .gitignore
│
├── src/
│   ├── models/
│   │   └── model.py                # LLM configurations (Gemini + Groq)
│   │
│   ├── vectordb/
│   │   └── chroma.py               # ChromaDB retriever setup
│   │
│   └── workflow/
│       ├── state.py                # LangGraph state definition
│       ├── graph.py                # LangGraph workflow graph compilation
│       │
│       ├── chains/                 # LangChain chains
│       │   ├── router.py           # Query routing chain (Groq)
│       │   ├── generation.py       # RAG generation chain (Gemini)
│       │   ├── retrieval_grader.py # Document relevance grading chain
│       │   ├── hallucination_grader.py  # Hallucination detection chain
│       │   └── answer_grader.py    # Answer quality grading chain
│       │
│       ├── nodes/                  # LangGraph node functions
│       │   ├── retrieve.py         # Vector store retrieval node
│       │   ├── grade_documents.py  # Document grading node
│       │   ├── generate.py         # Answer generation node
│       │   ├── web_search.py       # Tavily web search node
│       │   ├── check_hallucination.py  # Hallucination check node
│       │   └── check_answer.py     # Answer quality check node
│       │
│       └── prompts/
│           └── router_prompt.py    # Routing prompt template
│
├── data/
│   └── ingestion.py                # Document loading, chunking & ChromaDB ingestion
│
├── documents/                      # Source knowledge base (17 scheme files)
│   ├── pm_kisan.txt
│   ├── pmfby_crop_insurance.txt
│   ├── pmksy_irrigation.txt
│   ├── pm_kusum_solar_pump.txt
│   ├── kcc_kisan_credit_card.txt
│   ├── ka_krishi_bhagya.txt
│   ├── ka_bhoochetana_soil_health.txt
│   ├── ka_ganga_kalyana_borewell.txt
│   ├── ka_raitha_siri_millet.txt
│   ├── ka_pashu_bhagya_livestock.txt
│   ├── ka_mechanisation_seeds_inputs.txt
│   ├── ka_crop_scheme_mapping.txt
│   ├── ka_coffee_board_schemes.txt
│   ├── aif_agri_infrastructure_fund.txt
│   ├── nhm_horticulture.txt
│   ├── pkvy_organic_farming.txt
│   └── smam_farm_equipment.txt
│
├── chroma_db/                      # Persisted ChromaDB vector store
│
├── frontend/                       # React + Vite frontend
│   ├── package.json
│   ├── vite.config.js              # Dev server with API proxy to :8000
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx                 # Main app with SSE streaming
│       ├── App.css                 # Global styles
│       ├── index.css
│       ├── i18n/
│       │   └── translations.js     # English + Kannada translations
│       ├── hooks/
│       │   ├── useSpeechToText.js   # Voice input hook
│       │   └── useTextToSpeech.js   # Voice output hook
│       └── components/
│           ├── Header.jsx
│           ├── TabBar.jsx           # Advisor / Planner tabs
│           ├── Sidebar.jsx          # Farmer profile + demo questions
│           ├── ChatArea.jsx         # Chat message list
│           ├── ChatInput.jsx        # Message input with mic button
│           ├── ChatMessage.jsx      # Individual message bubble
│           ├── MicButton.jsx        # Voice input button
│           ├── SpeechButton.jsx     # Text-to-speech button
│           ├── LanguageSelector.jsx # EN / KN toggle
│           ├── WorkflowPanel.jsx    # Real-time agentic workflow steps
│           ├── SourcesPanel.jsx     # Retrieved document sources
│           └── planner/
│               ├── PlannerPage.jsx
│               ├── PlannerForm.jsx       # Detailed farm profile form
│               ├── PlannerResults.jsx    # Income recommendations list
│               ├── PlannerInsights.jsx   # Summary insights
│               └── RecommendationCard.jsx # Individual recommendation card
│
├── test_generation.py              # Generation chain tests
├── test_grader.py                  # Grader chain tests
├── test_models.py                  # Model initialization tests
├── test_retrieval.py               # Retrieval tests
└── test_router.py                  # Router chain tests
```

---

## 📚 Knowledge Base

The system's knowledge base consists of **17 curated government scheme documents** covering:

### Central Government Schemes

| Scheme | File | Description |
|---|---|---|
| PM-KISAN | `pm_kisan.txt` | Direct income support of ₹6,000/year to farmer families |
| PMFBY | `pmfby_crop_insurance.txt` | Crop insurance against natural calamities |
| PMKSY | `pmksy_irrigation.txt` | Micro-irrigation and watershed development |
| PM-KUSUM | `pm_kusum_solar_pump.txt` | Solar pump sets and grid-connected solar power |
| KCC | `kcc_kisan_credit_card.txt` | Subsidized credit for agricultural needs |
| AIF | `aif_agri_infrastructure_fund.txt` | Infrastructure financing for post-harvest management |
| NHM | `nhm_horticulture.txt` | National Horticulture Mission support |
| PKVY | `pkvy_organic_farming.txt` | Organic farming promotion and certification |
| SMAM | `smam_farm_equipment.txt` | Farm mechanization and equipment subsidies |

### Karnataka State Schemes

| Scheme | File | Description |
|---|---|---|
| Krishi Bhagya | `ka_krishi_bhagya.txt` | Farm ponds, polyhouse, drip irrigation |
| Bhoochetana | `ka_bhoochetana_soil_health.txt` | Soil health improvement program |
| Ganga Kalyana | `ka_ganga_kalyana_borewell.txt` | Borewell and pumpset for SC/ST farmers |
| Raitha Siri | `ka_raitha_siri_millet.txt` | Millet promotion and incentives |
| Pashu Bhagya | `ka_pashu_bhagya_livestock.txt` | Livestock rearing for landless and small farmers |
| Mechanisation | `ka_mechanisation_seeds_inputs.txt` | Seeds, inputs, and mechanization support |
| Crop Mapping | `ka_crop_scheme_mapping.txt` | Crop-to-scheme mapping reference |
| Coffee Board | `ka_coffee_board_schemes.txt` | Coffee cultivation specific schemes |

### Data Processing

- **Loader**: `TextLoader` with UTF-8 encoding
- **Splitter**: `RecursiveCharacterTextSplitter` (chunk_size=1000, overlap=200)
- **Embeddings**: `sentence-transformers/all-MiniLM-L6-v2`
- **Vector Store**: ChromaDB with persistent storage at `chroma_db/`
- **Retrieval**: Top-5 most relevant chunks per query

---

## 🔄 Agentic Workflow

The system implements a **LangGraph StateGraph** with the following agentic pipeline:

```
                    ┌─────────────────┐
                    │  User Question  │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   ROUTER (Groq) │
                    │  Llama 3.3 70B  │
                    └───┬─────────┬───┘
                        │         │
               vectorstore    websearch
                        │         │
              ┌─────────▼───┐  ┌──▼───────────┐
              │  RETRIEVE   │  │  WEB SEARCH  │
              │  (ChromaDB) │  │   (Tavily)   │
              └─────────┬───┘  └──────┬───────┘
                        │             │
              ┌─────────▼───┐         │
              │   GRADER    │         │
              │   (Groq)    │         │
              └─────────┬───┘         │
                        │             │
                        └──────┬──────┘
                               │
                      ┌────────▼────────┐
                      │   GENERATE      │
                      │  (Gemini 2.5    │
                      │   Flash)        │
                      └────────┬────────┘
                               │
                      ┌────────▼────────┐
                      │      END        │
                      └─────────────────┘
```

### Node Descriptions

1. **Router**: Analyzes the user query and routes to either the vector store (for scheme-related questions) or web search (for real-time data like weather, market prices, MSP)
2. **Retrieve**: Fetches the top-5 most relevant document chunks from ChromaDB
3. **Grade Documents**: Evaluates each retrieved document for relevance to the query, filtering out irrelevant ones
4. **Web Search**: Uses Tavily API to search the web for real-time information
5. **Generate**: Produces a structured, farmer-friendly recommendation using Gemini 2.5 Flash with the retrieved/searched context

### Additional Chains (available for extended workflows)

- **Hallucination Grader**: Checks if the generated answer is grounded in the source documents
- **Answer Grader**: Evaluates whether the answer sufficiently addresses the farmer's question

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/chat` | Synchronous chat — returns full response with sources and grading results |
| `POST` | `/chat/stream` | Streaming chat — returns SSE events for each workflow step in real-time |
| `POST` | `/income-planner` | AI-powered income source recommendations based on detailed farmer profile |
| `GET` | `/health` | Health check endpoint |

### Request/Response Examples

#### `POST /chat`

**Request:**
```json
{
  "question": "I want to dig a borewell",
  "language": "en"
}
```

**Response:**
```json
{
  "generation": "🎯 **Recommended Scheme: Ganga Kalyana** ...",
  "retrieved_sources": ["ka_ganga_kalyana_borewell.txt"],
  "routing_decision": "vectorstore",
  "grading_results": [
    { "source": "ka_ganga_kalyana_borewell.txt", "relevant": true },
    { "source": "pmksy_irrigation.txt", "relevant": false }
  ]
}
```

#### `POST /income-planner`

**Request:**
```json
{
  "district": "Mandya",
  "total_land": 5.0,
  "cultivated_land": 3.0,
  "free_land": 2.0,
  "current_crops": "Paddy, Sugarcane",
  "irrigation": "Canal",
  "water_source": "River",
  "soil_type": "Black",
  "capital_available": 50000,
  "existing_livestock": "2 cows",
  "existing_infrastructure": ["Borewell", "Storage shed"],
  "language": "en"
}
```

---

## 🚀 Getting Started

### Prerequisites

- **Python** 3.10 or higher
- **Node.js** 18+ and **npm**
- API keys for:
  - [Groq](https://console.groq.com/) (Llama 3.3 70B for routing/grading)
  - [Google AI Studio](https://aistudio.google.com/) (Gemini 2.5 Flash for generation)
  - [Tavily](https://tavily.com/) (Web search fallback)

### 1. Backend Setup

```bash
# Clone the repository
git clone <repository-url>
cd project

# Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install Python dependencies
pip install -r requirements.txt
```

### 2. Data Ingestion

Before running the application, you need to ingest the scheme documents into ChromaDB:

```bash
python data/ingestion.py
```

This will:
- Load all 17 `.txt` files from the `documents/` folder
- Split them into chunks (1000 chars with 200 char overlap)
- Generate embeddings using `all-MiniLM-L6-v2`
- Store everything in the `chroma_db/` directory

### 3. Start the Backend Server

```bash
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

The FastAPI server will be available at `http://localhost:8000`.

- API docs: `http://localhost:8000/docs`
- Health check: `http://localhost:8000/health`

### 4. Frontend Setup

```bash
cd frontend

# Install Node.js dependencies
npm install

# Start the development server
npm run dev
```

The React frontend will be available at `http://localhost:5173`.

> **Note**: The Vite dev server is configured to proxy API requests (`/chat`, `/chat/stream`, `/income-planner`, `/health`) to `http://localhost:8000`.

### Alternative: Streamlit UI

For a simpler interface, you can also run the Streamlit app:

```bash
streamlit run app.py
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root with the following keys:

```env
GROQ_API_KEY=your_groq_api_key_here
GOOGLE_API_KEY=your_google_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
```

| Variable | Service | Used For |
|---|---|---|
| `GROQ_API_KEY` | Groq Cloud | Query routing, document grading, hallucination checking |
| `GOOGLE_API_KEY` | Google AI Studio | Final answer generation (Gemini 2.5 Flash) |
| `TAVILY_API_KEY` | Tavily | Web search for real-time information |

---

## 💡 Demo Questions

Try these sample queries to explore the system:

| Question | Expected Route |
|---|---|
| "I want to dig a borewell" | Vectorstore → Ganga Kalyana |
| "I am an SC farmer and need irrigation support" | Vectorstore → Ganga Kalyana / PMKSY |
| "I want to buy a tractor but cannot afford it" | Vectorstore → SMAM |
| "I want to install a solar pump" | Vectorstore → PM-KUSUM |
| "My crop was damaged due to rain" | Vectorstore → PMFBY |
| "I grow ragi. Which schemes can help me?" | Vectorstore → Raitha Siri |
| "I want to start organic farming" | Vectorstore → PKVY |
| "I need a farm pond for rainwater storage" | Vectorstore → Krishi Bhagya |
| "What schemes are available for coffee farmers?" | Vectorstore → Coffee Board |
| "What is the current MSP for wheat?" | Web Search → Tavily |
| "What is the weather forecast for Bangalore?" | Web Search → Tavily |

---

## 🧪 Testing

Run the test suite to verify individual components:

```bash
# Test model initialization
python test_models.py

# Test query routing
python test_router.py

# Test document retrieval
python test_retrieval.py

# Test document grading
python test_grader.py

# Test answer generation
python test_generation.py
```

---

## 📸 Screenshots

> _Run the application and visit `http://localhost:5173` to see the full dashboard with:_
> - **Left Panel**: Farmer profile form and demo questions
> - **Center Panel**: Chat interface with streaming responses
> - **Right Panel**: Real-time workflow steps and retrieved document sources
> - **Income Planner Tab**: Detailed farm profile form with AI-generated income recommendations

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

---

## 📄 License

This project is developed as a **6th Semester Mini Project** for academic purposes.

---

<p align="center">
  Built with ❤️ using <b>LangGraph</b> • <b>ChromaDB</b> • <b>Groq</b> • <b>Gemini</b> • <b>Tavily</b> • <b>React</b> • <b>FastAPI</b>
</p>
