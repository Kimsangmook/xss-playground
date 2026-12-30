package main

import (
	"html/template"
	"net/http"
)

type Incident struct {
	Title   string
	Service string
	Message template.HTML
}

var incidents []Incident

var indexPage = template.Must(template.New("index").Parse(`<!doctype html>
<title>Status</title>
{{range .}}<article data-service="{{.Service}}">
<h2>{{.Title}}</h2>
<div>{{.Message}}</div>
</article>{{end}}`))

func index(w http.ResponseWriter, r *http.Request) {
	indexPage.Execute(w, incidents)
}

func report(w http.ResponseWriter, r *http.Request) {
	incidents = append(incidents, Incident{
		Title:   r.FormValue("title"),
		Service: r.FormValue("service"),
		Message: template.HTML(r.FormValue("message")),
	})
	http.Redirect(w, r, "/", http.StatusSeeOther)
}
