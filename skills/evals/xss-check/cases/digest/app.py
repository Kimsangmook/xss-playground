from html import escape

from flask import Flask, Response, request

from .notes import recent_notes
from .render import render_page

app = Flask(__name__)


@app.get("/digest")
def digest():
    return Response(render_page(recent_notes()), mimetype="text/html")


@app.get("/digest/status")
def status():
    week = request.args.get("week", "this week")
    return f"<p>No digest was sent for {week}.</p>"


@app.get("/digest/unsubscribed")
def unsubscribed():
    email = request.args.get("email", "")
    return f"<p>{escape(email)} will no longer receive the digest.</p>"
