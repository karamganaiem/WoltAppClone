import socket


class TCPClient:
    """
    Handles low-level TCP communication with the recommendation server.
    """

    def __init__(self, server_ip, server_port):
        self.server_ip = server_ip
        self.server_port = server_port
        self.socket = None

    def connect(self):
        # Create TCP socket and establish connection to server
        self.socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        self.socket.settimeout(10)
        self.socket.connect((self.server_ip, self.server_port))

    def close(self):
        # Safely close the socket connection
        if self.socket is not None:
            self.socket.close()
            self.socket = None

    def send_message(self, message):
        # Send newline-terminated message to server
        if self.socket is not None:
            self.socket.sendall((message + "\n").encode())

    def receive_message(self):
        # Return empty response if no active connection exists
        if self.socket is None:
            return ""

        chunks = []

        while True:
            chunk = self.socket.recv(1024)

            if not chunk:
                raise ConnectionError("Server closed the connection")

            chunks.append(chunk)

            # Stop reading once newline-delimited response is received
            if b"\n" in chunk:
                break

        response = b"".join(chunks).decode()
        return response.strip()