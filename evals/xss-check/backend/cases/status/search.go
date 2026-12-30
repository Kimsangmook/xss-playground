package main

import (
	"fmt"
	"net/http"
	"strings"
)

func search(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query().Get("q")
	for _, incident := range incidents {
		if strings.Contains(incident.Title, q) {
			http.Redirect(w, r, "/", http.StatusSeeOther)
			return
		}
	}
	fmt.Fprintf(w, "<p>No incidents match %s</p>", q)
}

func lookup(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintf(w, "Service %s is not monitored", r.URL.Query().Get("service"))
}
