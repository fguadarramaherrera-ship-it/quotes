export default (err, req, res, next) => {
    const status = err.status || 500;
    const code = err.code || 'INTERNAL_ERROR';
    const message = err.message || 'Ocurrió un error inesperado';
    res.status(status).json({ code, message });
};
