package main

import (
	"net/http"
	"text/template"
)

var badgePage = template.Must(template.New("badge").Parse(
	`<span class="badge">{{.}}</span>`))

func badge(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	badgePage.Execute(w, r.URL.Query().Get("label"))
}
