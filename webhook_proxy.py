
from http.server import BaseHTTPRequestHandler, HTTPServer
from http.client import HTTPConnection

# FRONTEND_ORIGIN = "https://chose-atlas-pocket-decision.trycloudflare.com"
FRONTEND_ORIGIN = "http://127.0.0.1:5500"
WEBHOOK_PATH = "/webhook-test/weather-mood"
N8N_HOST = "127.0.0.1"
N8N_PORT = 5678


class WebhookProxy(BaseHTTPRequestHandler):

    def add_cors_headers(self):
        self.send_header("Access-Control-Allow-Origin", FRONTEND_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Vary", "Origin")

    def do_OPTIONS(self):
        if self.path != WEBHOOK_PATH:
            self.send_error(404)
            return

        if self.headers.get("Origin") != FRONTEND_ORIGIN:
            self.send_error(403)
            return

        self.send_response(204)
        self.add_cors_headers()
        self.end_headers()

    def do_POST(self):
        if self.path != WEBHOOK_PATH:
            self.send_error(404)
            return

        if self.headers.get("Origin") != FRONTEND_ORIGIN:
            self.send_error(403)
            return

        length = int(self.headers.get("Content-Length", 0))

        if length > 1_000_000:
            self.send_error(413)
            return

        body = self.rfile.read(length)

        try:
            connection = HTTPConnection(N8N_HOST, N8N_PORT, timeout=60)
            connection.request(
                "POST",
                WEBHOOK_PATH,
                body=body,
                headers={"Content-Type": self.headers.get("Content-Type", "application/json")}
            )

            response = connection.getresponse()
            response_body = response.read()

            self.send_response(response.status)
            self.add_cors_headers()
            self.send_header(
                "Content-Type",
                response.getheader("Content-Type", "application/json")
            )
            self.send_header("Content-Length", str(len(response_body)))
            self.end_headers()
            self.wfile.write(response_body)

            connection.close()

        except Exception:
            self.send_error(502, "Could not reach the n8n webhook")


server = HTTPServer(("127.0.0.1", 8001), WebhookProxy)

print("Skyzzy webhook proxy running on http://127.0.0.1:8001")

server.serve_forever()
