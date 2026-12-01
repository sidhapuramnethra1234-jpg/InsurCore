function authenticateUser(req, res, next) {
    req.user = { id: 1, role: 'ADMIN' };
    next();
}

function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Access forbidden: Insufficient permissions' });
        }
        next();
    };
}

module.exports = { authenticateUser, authorizeRoles };