// servers/cppServer.js
import net from 'net';
import { parseCPPResponse } from './tcpHelper.js';
import { appError } from '../middleware/appError.js';

const CPP_SERVER_HOST = process.env.CPP_SERVER_HOST || 'localhost';
const CPP_SERVER_PORT = parseInt(process.env.CPP_SERVER_PORT, 10) || 5000;

let cppSocket = null;
const commandQueue = [];
let isProcessing = false;
let commandTimeout = null;

const connectToCppServer = () => {
    cppSocket = new net.Socket();

    // open TCP connection to C++ server
    cppSocket.connect(CPP_SERVER_PORT, CPP_SERVER_HOST, () => {
        processNextCommand();
    });

    cppSocket.on('data', (data) => {
        // clear timeout once response arrives
        if (commandTimeout) clearTimeout(commandTimeout);

        const responseText = data.toString();
        const parsedResult = parseCPPResponse(responseText);

        // resolve the oldest queued command
        if (commandQueue.length > 0) {
            const currentCommand = commandQueue.shift();
            currentCommand.resolve(parsedResult);
        }

        // allow next command to be processed
        isProcessing = false;
        processNextCommand();
    });

    cppSocket.on('error', (err) => {
        console.error("TCP Connection Error:", err.message);

        // clear pending timeout on error
        if (commandTimeout) clearTimeout(commandTimeout);

        // reject only the current command in queue
        if (commandQueue.length > 0) {
            const currentCommand = commandQueue.shift();
            currentCommand.reject(
                new appError(`C++ Server TCP Error: ${err.message}`, 500)
            );
        }

        // reset state so system can recover
        isProcessing = false;
    });

    cppSocket.on('close', () => {
        // auto-reconnect after connection drops
        setTimeout(connectToCppServer, 2000);
    });
};

connectToCppServer();

const processNextCommand = () => {
    // prevent parallel writes or empty queue
    if (
        isProcessing ||
        commandQueue.length === 0 ||
        !cppSocket ||
        cppSocket.readyState !== 'open'
    ) {
        return;
    }

    isProcessing = true;

    // take next command but keep it in queue until response arrives
    const nextCmd = commandQueue[0];

    // safety timeout in case C++ server does not respond
    commandTimeout = setTimeout(() => {
        if (commandQueue.length > 0) {
            const currentCommand = commandQueue.shift();
            currentCommand.reject(
                new appError("C++ Server Timeout - No response received", 504)
            );
        }

        // allow next command even after timeout
        isProcessing = false;
        processNextCommand();
    }, 2000);

    // send command to C++ server
    cppSocket.write(nextCmd.command + '\n');
};

export const sendTCPCommand = (command) => {
    return new Promise((resolve, reject) => {
        // push command into FIFO queue
        commandQueue.push({ command, resolve, reject });

        // try to process immediately if possible
        processNextCommand();
    });
};