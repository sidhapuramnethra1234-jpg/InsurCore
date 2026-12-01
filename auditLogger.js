// InsurCore - Assessment 07: Immutable Audit Logging Utility

const auditLogs = [];

const logAuditEvent = (entityType, entityId, action, performedBy, details = {}) => {
    const entry = Object.freeze({
        id: auditLogs.length + 1,
        entity_type: entityType,
        entity_id: entityId,
        action: action,
        performed_by: performedBy || 'SYSTEM',
        details: details,
        timestamp: new Date().toISOString()
    });

    auditLogs.push(entry);
    console.log(`[AUDIT LOG] ${entry.timestamp} | ${entry.entity_type} #${entry.entity_id} | ${entry.action} by ${entry.performed_by}`);
    return entry;
};

const auditMiddleware = (entityType) => {
    return (req, res, next) => {
        res.on('finish', () => {
            if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) && res.statusCode < 400) {
                const user = req.user ? `${req.user.role}:${req.user.id}` : 'ANONYMOUS';
                logAuditEvent(entityType, req.params.id || 0, `${req.method} ${req.originalUrl}`, user, req.body);
            }
        });
        next();
    };
};

const getAuditLogs = () => [...auditLogs];

module.exports = {
    logAuditEvent,
    auditMiddleware,
    getAuditLogs
};