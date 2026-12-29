import json
import os
import urllib.request

API = os.environ.get("NOTES_API", "http://localhost:4000")


def recent_notes():
    with urllib.request.urlopen(f"{API}/api/notes/recent") as response:
        return json.load(response)
