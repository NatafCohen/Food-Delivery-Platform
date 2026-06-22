import socket
import sys

def execute_command(client_socket):
    # Read command from terminal
    user_input = input()
    if not user_input:
        return True
    
    # Send the command to the server
    client_socket.send(user_input.encode())
    # Receive the response from the server (up to 4096 bytes)
    response = client_socket.recv(4096).decode()
    if not response:
        return False  
    # Print the server's response exactly as received
    print(response, end="")
    return True

def server_loop(client_socket):
    while True:
        try:
            # Execute the command and check if we should keep running
            keep_running = execute_command(client_socket)
            if not keep_running:
                break
        except EOFError:
            # Handle Ctrl+D gracefully
            break
        except Exception:
            # Keep the client running even if a single command fails
            continue

def main():
    # Check for mandatory command-line arguments
    if len(sys.argv) < 3:
        return
    # Validate and parse the server IP and port
    server_ip = sys.argv[1]
    server_port = int(sys.argv[2])

    try:
        # Create a TCP/IP socket
        client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        # Establish connection to the server
        client_socket.connect((server_ip, server_port))
        server_loop(client_socket)
    except Exception:
        # Silent failure for connection issues
        pass
    finally:
        # Clean up the connection
        client_socket.close()

if __name__ == "__main__":
    main()