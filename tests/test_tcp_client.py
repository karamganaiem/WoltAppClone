import unittest
from unittest.mock import Mock, patch
import socket
import sys
import os

# 1. Get the directory this test file is in (the 'tests' folder)
current_dir = os.path.dirname(os.path.abspath(__file__))

# 2. Go up one level (..), then down into the folder holding the client code
# NOTE: If you put tcp_client.py directly in 'src', change this to '../src'
src_client_dir = os.path.abspath(os.path.join(current_dir, '../src/client'))

# 3. Add it to Python's path
sys.path.insert(0, src_client_dir)

# 4. Now the import will find the file!
from tcp_client import TCPClient


class TCPClientTest(unittest.TestCase):

    def test_initializes_with_server_ip_and_port(self):
        client = TCPClient("127.0.0.1", 5555)

        self.assertEqual(client.server_ip, "127.0.0.1")
        self.assertEqual(client.server_port, 5555)
        self.assertIsNone(client.socket)

    @patch("socket.socket")
    def test_connect_creates_socket_and_connects_to_server(self, mock_socket_class):
        mock_socket = Mock()
        mock_socket_class.return_value = mock_socket

        client = TCPClient("127.0.0.1", 5555)
        client.connect()

        mock_socket_class.assert_called_once_with(socket.AF_INET, socket.SOCK_STREAM)
        mock_socket.settimeout.assert_called_once_with(10)
        mock_socket.connect.assert_called_once_with(("127.0.0.1", 5555))

    def test_close_closes_socket_and_sets_it_to_none(self):
        client = TCPClient("127.0.0.1", 5555)
        mock_socket = Mock()
        client.socket = mock_socket

        client.close()

        mock_socket.close.assert_called_once()
        self.assertIsNone(client.socket)

    def test_send_message_sends_message_with_newline(self):
        client = TCPClient("127.0.0.1", 5555)
        mock_socket = Mock()
        client.socket = mock_socket

        client.send_message("help")

        mock_socket.sendall.assert_called_once_with(b"help\n")

    def test_receive_message_returns_single_chunk_response(self):
        client = TCPClient("127.0.0.1", 5555)
        mock_socket = Mock()
        mock_socket.recv.return_value = b"OK\n"
        client.socket = mock_socket

        response = client.receive_message()

        self.assertEqual(response, "OK")

    def test_receive_message_handles_fragmented_response_until_newline(self):
        client = TCPClient("127.0.0.1", 5555)
        mock_socket = Mock()
        mock_socket.recv.side_effect = [
            b"add [userid] ",
            b"[productid]\n"
        ]
        client.socket = mock_socket

        response = client.receive_message()

        self.assertEqual(response, "add [userid] [productid]")
        self.assertEqual(mock_socket.recv.call_count, 2)

    def test_receive_message_raises_connection_error_when_server_closes_connection(self):
        client = TCPClient("127.0.0.1", 5555)
        mock_socket = Mock()
        mock_socket.recv.return_value = b""
        client.socket = mock_socket

        with self.assertRaises(ConnectionError):
            client.receive_message()

    def test_receive_message_raises_connection_error_on_server_disconnect(self):
        client = TCPClient("127.0.0.1", 5555)

        mock_socket = Mock()
        mock_socket.recv.return_value = b""

        client.socket = mock_socket

        with self.assertRaises(ConnectionError):
            client.receive_message()
    def test_close_does_nothing_when_socket_is_none(self):
        client = TCPClient("127.0.0.1", 5555)

        client.close()

        self.assertIsNone(client.socket)

if __name__ == "__main__":
    unittest.main()