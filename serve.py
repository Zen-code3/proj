#!/usr/bin/env python3
"""Start a local dev server for Qualimed Pharmacy."""

import http.server
import os
import socket
import socketserver
import sys

DEFAULT_PORT = 5500
ROOT = os.path.dirname(os.path.abspath(__file__))


def find_available_port(start: int) -> int:
    for port in range(start, start + 20):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as test_socket:
            test_socket.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            try:
                test_socket.bind(("127.0.0.1", port))
            except OSError:
                continue
            return port
    raise RuntimeError(f"No free port found near {start}")


def main() -> None:
    os.chdir(ROOT)
    port = find_available_port(DEFAULT_PORT)
    handler = http.server.SimpleHTTPRequestHandler

    class ReusableServer(socketserver.TCPServer):
        allow_reuse_address = True

    with ReusableServer(("127.0.0.1", port), handler) as httpd:
        url = f"http://127.0.0.1:{port}/index.html"
        print(f"Serving Qualimed Pharmacy at {url}")
        if port != DEFAULT_PORT:
            print(
                f"Note: port {DEFAULT_PORT} was busy; using {port} instead.",
                file=sys.stderr,
            )
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()
