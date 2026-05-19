import unittest
import subprocess
import time
import os
import sys

# 1. Get the directory this test file is in (the 'tests' folder)
current_dir = os.path.dirname(os.path.abspath(__file__))

# 2. Go up one level (..), then down into the folder holding the client code
# NOTE: If you put tcp_client.py directly in 'src', change this to '../src'
src_client_dir = os.path.abspath(os.path.join(current_dir, '../src/client'))

# 3. Add it to Python's path
sys.path.insert(0, src_client_dir)

# 4. Now the import will find the file!
from tcp_client import TCPClient


class ClientIntegrationTest(unittest.TestCase):

    def setUp(self):
        self.server_process = subprocess.Popen(
            ["./build/WoltApp", "5555"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )

        time.sleep(2)

        if self.server_process.poll() is not None:
            stdout, stderr = self.server_process.communicate()
            raise RuntimeError(f"Server failed to start.\nSTDOUT:\n{stdout}\nSTDERR:\n{stderr}")

    def tearDown(self):
        self.server_process.terminate()
        self.server_process.wait()

        if self.server_process.stdout:
            self.server_process.stdout.close()

        if self.server_process.stderr:
            self.server_process.stderr.close()

    def test_client_connects_to_server(self):
        client = TCPClient("127.0.0.1", 5555)

        client.connect()

        self.assertIsNotNone(client.socket)

        client.close()

    def test_help_command_returns_valid_response(self):
        client = TCPClient("127.0.0.1", 5555)

        client.connect()
        client.send_message("help")
        response = client.receive_message()
        client.close()

        self.assertIn("add", response)
        self.assertIn("recommend", response)
        self.assertIn("help", response)

    def test_multiple_commands_in_same_session(self):
        client = TCPClient("127.0.0.1", 5555)

        client.connect()

        client.send_message("help")
        response1 = client.receive_message()

        client.send_message("help")
        response2 = client.receive_message()

        client.close()

        self.assertIn("help", response1)
        self.assertIn("help", response2)

    def test_server_disconnect_during_session(self):
        client = TCPClient("127.0.0.1", 5555)

        client.connect()

        self.server_process.terminate()
        self.server_process.wait()

        with self.assertRaises(Exception):
            client.receive_message()

        client.close()


if __name__ == "__main__":
    unittest.main()