function corsMiddleware(trustedOrigins) {
    return function (req, res, next) {
        const origin = req.headers.origin;

        if (!origin || trustedOrigins.includes(origin)) {
            res.setHeader('Access-Control-Allow-Origin', origin || '*');
            res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
            res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
            next();
        } else {
            res.status(403).send('Forbidden: Untrusted origin');
        }
    };
}

module.exports = corsMiddleware;