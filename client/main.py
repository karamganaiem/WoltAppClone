import sys
from tcp_client import TCPClient


def main():
    if len(sys.argv) != 3:
        print("Usage: python main.py <server_ip> <server_port>")
        return

    server_ip = sys.argv[1]

    try:
        server_port = int(sys.argv[2])
    except ValueError:
        print("Invalid port: port must be a number")
        return

    if server_port < 1 or server_port > 65535:
        print("Invalid port: port must be between 1 and 65535")
        return

    client = TCPClient(server_ip, server_port)

    try:
        client.connect()
        print(f"Connected to server at {server_ip}:{server_port}")

        while True:
            user_input = input("> ").strip()

            if not user_input:
                continue

            if user_input.lower() == "exit":
                print("Closing client")
                break

            client.send_message(user_input)

            response = client.receive_message()

            print(f"Server response: {response}")

    except TimeoutError:
        print("No response from server")

    except ConnectionRefusedError:
        print("Connection failed: server is not running or refused the connection")

    except OSError:
        print("Connection lost")

    except KeyboardInterrupt:
        print("\nClosing client")

    finally:
        client.close()


if __name__ == "__main__":
    main()