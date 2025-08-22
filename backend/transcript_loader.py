import os
import webvtt
from io import StringIO

def load_transcripts(transcripts_dir='../transcripts'):
    """
    Loads and parses all .vtt transcript files from a directory.

    Args:
        transcripts_dir (str): The path to the directory containing the .vtt files.

    Returns:
        list: A list of tuples, where each tuple contains the filename and the full
              text of the transcript.
    """
    transcripts = []
    if not os.path.isdir(transcripts_dir):
        print(f"Directory not found: {transcripts_dir}")
        return transcripts

    for filename in os.listdir(transcripts_dir):
        if filename.endswith(".vtt"):
            filepath = os.path.join(transcripts_dir, filename)
            try:
                captions = webvtt.read(filepath)
                # Join all caption text, stripping leading/trailing whitespace from each
                full_text = " ".join([caption.text.strip() for caption in captions])
                transcripts.append((filename, full_text))
            except Exception as e:
                print(f"Error processing file {filename}: {e}")
    return transcripts
