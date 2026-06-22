// Create a 404 error for any unmatched route
export const notFoundHandler = (req, res, next) => {
    const error = new Error(`Route Not Found - ${req.originalUrl}`);
    error.status = 404;
    next(error);
};
// global error catcher
export const errorHandler = (err, req, res, next) => {
    // defining status error
    const statusCode = err.status || 500;
    
    // defining the message of the error
    const message = err.message || "Internal Server Error";

    return res.status(statusCode).json({
        error: {
            message: message,
            status: statusCode
        }
    });
};