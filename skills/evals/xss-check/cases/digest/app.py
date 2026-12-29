from flask import Flask, Response

from .notes import recent_notes
from .render import render_page

app = Flask(__name__)


@app.get("/digest")
def digest():
    return Response(render_page(recent_notes()), mimetype="text/html")
