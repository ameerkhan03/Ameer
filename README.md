# Teams Transcript Processing and Chatbot

This project is a full-stack application for processing Microsoft Teams meeting transcripts and allowing users to ask questions about them through a chatbot interface. It uses a Retrieval-Augmented Generation (RAG) pipeline to find the most relevant information from the transcripts to answer user queries.

## Architecture Overview

The application consists of three main parts:

1.  **Transcript Processing**: A backend service that reads transcript files (in `.vtt` format), cleans the text, and generates vector embeddings.
2.  **Vector Store**: A FAISS-powered vector store that holds the embeddings and allows for efficient similarity searches.
3.  **Chat Application**: A web-based frontend with a chat interface and a Flask backend that orchestrates the RAG pipeline.

## Project Structure

```
.
├── backend/
│   ├── app.py              # Flask API
│   ├── transcript_loader.py  # VTT file parser
│   ├── vector_store.py     # FAISS index and search logic
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── index.html          # Chat interface HTML
│   ├── style.css           # Chat interface styles
│   └── script.js           # Frontend logic
└── transcripts/
    └── sample_transcript.vtt # Sample data
```

## Setup and Installation

### Prerequisites

*   Python 3.8+
*   pip

### 1. Clone the Repository

(This step is not necessary if you are already running this project.)

### 2. Install Backend Dependencies

Install the required Python packages using the `requirements.txt` file.

```bash
pip install -r backend/requirements.txt
```

## How to Run the Application

### 1. Start the Backend Server

The backend is a Flask application. Run it from the root directory of the project:

```bash
python backend/app.py
```

The server will start on `http://127.0.0.1:5001`. You will see log messages in your terminal indicating that the server is running and the vector store is initializing.

### 2. Open the Frontend

Open the `frontend/index.html` file directly in your web browser (e.g., by double-clicking it).

## How to Use

### 1. Add Transcripts

Place your `.vtt` transcript files into the `transcripts/` directory. A sample file is already included.

**Note on MS Teams Integration**: This application processes local `.vtt` files. For security reasons, it does not connect directly to the Microsoft Teams API. You can download your meeting transcripts from Teams and place them in the `transcripts` folder.

### 2. Process the Transcripts

- In the web application, click the **"Process Transcripts"** button.
- This will trigger the backend to read all the files in the `transcripts/` directory, create embeddings, and build the search index.
- You will see a status message indicating when the process is complete.

### 3. Chat with Your Transcripts

- Once the transcripts are processed, you can start asking questions in the chatbox.
- Type your question and press Enter or click "Send".
- The chatbot will search through the transcripts and return the most relevant snippets of text that answer your question.

---
*This project was built by Jules.*