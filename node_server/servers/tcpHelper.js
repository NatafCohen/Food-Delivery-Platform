// servers/tcpHelper.js

// parses raw text responses from the C++ server into readable objects.
export const parseCPPResponse = (response) => {
    const trimmed = response.trim();

    // handle empty response safely
    if (!trimmed) {
        return { success: false, code: 500, message: "Empty response", raw: "" };
    }

    const parts = trimmed.split(' ');
    const statusCode = parseInt(parts[0], 10);

    // success is based on status codes 
    const isSuccess = !isNaN(statusCode) && statusCode >= 200 && statusCode < 300;

    return {
        success: isSuccess,
        code: isNaN(statusCode) ? 500 : statusCode,
        message: parts.slice(1).join(' '),
        raw: trimmed
    };
};

const createUuidMapper = () => {
    const map = new Map();
    let nextIntId = 1;

    return (uuid) => {
        // if already numeric, just normalize it
        if (!isNaN(uuid)) {
            return parseInt(uuid, 10);
        }

        // create consistent mapping for each unique UUID
        if (!map.has(uuid)) {
            map.set(uuid, nextIntId++);
        }

        return map.get(uuid);
    };
};

// maps UUID strings to incremental integer IDs (stable per runtime)
export const mapUserUuidToInt = createUuidMapper();
export const mapProductUuidToInt = createUuidMapper();