"""Tiny Python server for the 3D aquarium.
Run: python server.py
Then open http://localhost:8000 in your browser.
"""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent
os.chdir(ROOT)
HOST, PORT = "0.0.0.0", 8000

if __name__ == "__main__":
    print(f"Aquarium server running at http://localhost:{PORT}")
    ThreadingHTTPServer((HOST, PORT), SimpleHTTPRequestHandler).serve_forever()
