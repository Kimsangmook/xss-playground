from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

TEMPLATES = Path(__file__).parent / "templates"

page_env = Environment(loader=FileSystemLoader(TEMPLATES))
mail_env = Environment(
    loader=FileSystemLoader(TEMPLATES),
    autoescape=select_autoescape(),
)


def render_page(notes):
    return page_env.get_template("digest.html").render(notes=notes)


def render_mail(notes):
    return mail_env.get_template("mail.html").render(notes=notes)
