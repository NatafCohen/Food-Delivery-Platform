// Custom application error that carries an HTTP status code.
export class appError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.status = statusCode;
    }
}