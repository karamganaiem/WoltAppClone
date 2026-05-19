#include "App.h"
#include "server/SocketConnectionReader.h"
#include "server/SocketOutput.h"

#include <vector>
#include <string>
#include <map>
#include <memory>
#include <unistd.h>
#include <stdexcept>

using namespace std;

App::App(int clientSocket,
         map<string, unique_ptr<ICommand>>& commands,
         DataManager& dataManager)
    : clientSocket(clientSocket),
      commands(commands),
      dataManager(dataManager) {}

void App::run() {

    SocketConnectionReader reader(clientSocket);
    SocketOutput writer(clientSocket);

    try {
        while (true) {

            // 1. Read full command line safely (TCP-safe)
            string command = reader.readLine();

            // 2. Parse
            vector<string> result = parser.splitCommand(command);

            if (result.empty()) {
                writer.write("400 Bad Request\n");
                continue;
            }

            // 3. Find command
            auto it = commands.find(result[0]);

            string response;

            if (it != commands.end()) {

                    response = it->second->execute(result);
            } else {
                response = "400 Bad Request\n";
            }
            // 4. Send response
            writer.write(response);
        }

    }  catch (const runtime_error&) {
        // Happens when client disconnects in readLine()
        close(clientSocket);
    }

}