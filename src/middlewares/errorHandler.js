// Middleware quản lý lỗi tập trung
const errorHandler = (err, req, res, next) => {
    // Nếu lỗi có statusCode riêng thì dùng, không thì mặc định 500
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    // Log lỗi để debug
    console.error(`[Error] ${statusCode} - ${message}`);

    res.status(statusCode).json({
        success: false,
        error: message
    });
};

module.exports = errorHandler;
