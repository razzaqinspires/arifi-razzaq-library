# ARGUS v2

ARGUS v2 is a self-hosting web crawler designed for continuous intelligence gathering. It exposes an API that allows other systems (like HYDRA) to query its status and task it with new crawling operations.

### Features

- **Continuous Operation**: Runs as a server.
- **API Endpoints**: Provides a status endpoint for monitoring and a crawl endpoint for tasks.
- **Goquery**: Uses the goquery library for efficient web crawling.

### Installation

1.  Make sure you have Go installed.
2.  Navigate to the project directory.
3.  Run `go mod tidy` to download dependencies.
4.  Run `go run main.go` to start the server.

### API Endpoints

- **`/status`**: Returns the server's status.
- **`/crawl?url=<your-url>`**: Crawls the specified URL and returns the content length.

### License

This project is licensed under the MIT License.