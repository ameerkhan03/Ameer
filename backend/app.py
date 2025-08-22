import sys
import os
from flask import Flask, request, jsonify
from flask_cors import CORS

# Add the backend directory to the Python path to allow for correct module imports
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from vector_store import VectorStore

# Define the base directory of the backend
BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
FAISS_INDEX_PATH = os.path.join(BACKEND_DIR, 'faiss_index.bin')
TEXT_CHUNKS_PATH = os.path.join(BACKEND_DIR, 'text_chunks.pkl')
TRANSCRIPTS_DIR = os.path.abspath(os.path.join(BACKEND_DIR, '..', 'transcripts'))


app = Flask(__name__)
CORS(app)

vector_store_instance = None

def initialize_vector_store():
    global vector_store_instance
    if vector_store_instance is None:
        print("Initializing VectorStore...")
        vector_store_instance = VectorStore()
        if os.path.exists(FAISS_INDEX_PATH):
            vector_store_instance.load_index(FAISS_INDEX_PATH, TEXT_CHUNKS_PATH)
        else:
            print("No existing index found. Use the /process-transcripts endpoint to build it.")

@app.route('/process-transcripts', methods=['POST'])
def process_transcripts_endpoint():
    if not vector_store_instance:
        return jsonify({"error": "Vector store not initialized."}), 500
    try:
        vector_store_instance.build_index(
            transcripts_dir=TRANSCRIPTS_DIR,
            force_rebuild=True,
            index_path=FAISS_INDEX_PATH,
            chunks_path=TEXT_CHUNKS_PATH
        )
        return jsonify({"message": "Transcripts processed and index built successfully."}), 200
    except Exception as e:
        print(f"Error processing transcripts: {e}")
        return jsonify({"error": f"An error occurred: {str(e)}"}), 500

@app.route('/chat', methods=['POST'])
def chat_endpoint():
    data = request.get_json()
    if not data or 'query' not in data:
        return jsonify({"error": "Query is missing from request body."}), 400
    query = data['query']
    if not vector_store_instance or vector_store_instance.index is None:
        return jsonify({"error": "Vector store is not ready. Please process transcripts first."}), 503
    try:
        search_results = vector_store_instance.search(query)
        response = {
            "answer": "Here is the most relevant information found in the transcripts:",
            "context": search_results
        }
        return jsonify(response), 200
    except Exception as e:
        print(f"Error during chat search: {e}")
        return jsonify({"error": f"An error occurred during search: {str(e)}"}), 500

if __name__ == '__main__':
    initialize_vector_store()
    app.run(host='0.0.0.0', port=5001, debug=True)
