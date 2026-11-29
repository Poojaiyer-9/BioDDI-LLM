#!/usr/bin/env python3
"""
Lightweight Web Server for DDI Instruction Tuning Research Demo
Author: Pooja V (Nagarjuna College of Engineering and Technology)
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

PORT = 8000
DIRECTORY = Path(__file__).parent.resolve()

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIRECTORY), **kwargs)

    def end_headers(self):
        # Enable CORS and caching headers for local testing
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        super().end_headers()

def main():
    os.chdir(str(DIRECTORY))
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        url = f"http://localhost:{PORT}"
        print("=" * 70)
        print("  DDI EXTRACTION LLM RESEARCH WEB APPLICATION DEMO")
        print("  Author: Pooja V (NCET Bengaluru)")
        print(f"  Serving live at: {url}")
        print("  Press Ctrl+C to stop the server.")
        print("=" * 70)
        
        # Automatically open in default browser
        try:
            webbrowser.open(url)
        except Exception:
            pass

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped gracefully.")

if __name__ == "__main__":
    main()
