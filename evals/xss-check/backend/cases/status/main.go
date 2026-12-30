package main

import (
	"log"
	"net/http"
)

func main() {
	http.HandleFunc("GET /{$}", index)
	http.HandleFunc("GET /search", search)
	http.HandleFunc("GET /lookup", lookup)
	http.HandleFunc("GET /badge", badge)
	http.HandleFunc("POST /incidents", report)
	log.Fatal(http.ListenAndServe(":4100", nil))
}
