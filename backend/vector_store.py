import os
import faiss
import numpy as np
from sentence_transformers import SentenceTransformer
from transcript_loader import load_transcripts
import pickle

MODEL_NAME = 'all-MiniLM-L6-v2'

class VectorStore:
    def __init__(self, model_name=MODEL_NAME):
        self.model = SentenceTransformer(model_name)
        self.index = None
        self.text_chunks = []

    def _chunk_text(self, text, chunk_size=256, overlap=64):
        """Splits text into smaller, overlapping chunks."""
        words = text.split()
        chunks = []
        for i in range(0, len(words), chunk_size - overlap):
            chunk = " ".join(words[i:i + chunk_size])
            chunks.append(chunk)
        return chunks

    def build_index(self, transcripts_dir, index_path, chunks_path, force_rebuild=False):
        """Loads transcripts, chunks them, creates embeddings, and builds a FAISS index."""
        if not force_rebuild and os.path.exists(index_path):
            print("Index already exists. Loading from disk.")
            self.load_index(index_path, chunks_path)
            return

        print("Loading transcripts...")
        transcripts = load_transcripts(transcripts_dir)

        if not transcripts:
            print("No transcripts found or loaded. Index not built.")
            return

        print("Chunking text...")
        all_chunks = []
        for filename, text in transcripts:
            chunks = self._chunk_text(text)
            all_chunks.extend([(filename, chunk) for chunk in chunks])

        self.text_chunks = all_chunks

        if not self.text_chunks:
            print("No text chunks to process. Index not built.")
            return

        print(f"Generating embeddings for {len(self.text_chunks)} chunks...")
        chunk_texts = [chunk for _, chunk in self.text_chunks]
        embeddings = self.model.encode(chunk_texts, convert_to_tensor=False, show_progress_bar=True)

        print("Building FAISS index...")
        dimension = embeddings.shape[1]
        self.index = faiss.IndexFlatL2(dimension)
        self.index.add(np.array(embeddings, dtype=np.float32))

        print(f"Index built successfully with {self.index.ntotal} vectors.")
        self.save_index(index_path, chunks_path)

    def save_index(self, index_path, chunks_path):
        """Saves the FAISS index and text chunks to disk."""
        if self.index is None:
            print("Index not built. Nothing to save.")
            return

        print(f"Saving FAISS index to {index_path}")
        faiss.write_index(self.index, index_path)

        print(f"Saving text chunks to {chunks_path}")
        with open(chunks_path, 'wb') as f:
            pickle.dump(self.text_chunks, f)

    def load_index(self, index_path, chunks_path):
        """Loads the FAISS index and text chunks from disk."""
        if not os.path.exists(index_path) or not os.path.exists(chunks_path):
            print("Index files not found. Please build the index first.")
            return False

        print(f"Loading FAISS index from {index_path}")
        self.index = faiss.read_index(index_path)

        print(f"Loading text chunks from {chunks_path}")
        with open(chunks_path, 'rb') as f:
            self.text_chunks = pickle.load(f)

        print("Index loaded successfully.")
        return True

    def search(self, query, k=3):
        """Searches the index for the top k most similar chunks to the query."""
        if self.index is None:
            print("Index not loaded or built.")
            return []

        print(f"Searching for: '{query}'")
        query_embedding = self.model.encode([query], convert_to_tensor=False)
        distances, indices = self.index.search(np.array(query_embedding, dtype=np.float32), k)

        results = []
        for i, idx in enumerate(indices[0]):
            if 0 <= idx < len(self.text_chunks):
                filename, chunk_text = self.text_chunks[idx]
                results.append({
                    "source": filename,
                    "text": chunk_text,
                    "distance": float(distances[0][i])
                })

        return results
