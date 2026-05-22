import dotenv from 'dotenv';
dotenv.config();

const errorMiddleware = (err, req, res, next) => {
    const statusCode = res.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message,
        stack: process.env.NODE_ENV === "development" ? err.stack : null,
    });
};

export default errorMiddleware;