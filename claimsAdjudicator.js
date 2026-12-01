// InsurCore - Assessment 08: Claims Adjudication & Business Rules Engine

const { logAuditEvent } = require('./middleware/auditLogger');

const adjudicateClaim = (claim, policy, decision, officerId, remarks = '') => {
    // 1. Validate Policy Status
    if (policy.status !== 'ACTIVE') {
        throw new Error('Cannot adjudicate claim: Associated policy is not ACTIVE.');
    }

    // 2. Validate Claim Status
    if (claim.status !== 'SUBMITTED' && claim.status !== 'UNDER_REVIEW') {
        throw new Error(`Claim has already been finalized with status: ${claim.status}`);
    }

    // 3. Validate Decision Input
    const validDecisions = ['APPROVED', 'REJECTED'];
    if (!validDecisions.includes(decision)) {
        throw new Error('Invalid adjudication decision. Must be APPROVED or REJECTED.');
    }

    // 4. Business Rule: Automatic Fraud/Limit Check
    if (decision === 'APPROVED' && claim.claim_amount <= 0) {
        throw new Error('Approved claim amount must be greater than zero.');
    }

    // Update Claim Record
    const previousStatus = claim.status;
    claim.status = decision;
    claim.adjudicated_by = officerId;
    claim.adjudication_remarks = remarks;
    claim.adjudicated_at = new Date().toISOString();

    // 5. Trigger Immutable Audit Log (Assessment 07 integration)
    logAuditEvent(
        'CLAIM',
        claim.id,
        `STATUS_CHANGE: ${previousStatus} -> ${decision}`,
        `OFFICER:${officerId}`,
        { claim_number: claim.claim_number, amount: claim.claim_amount, remarks }
    );

    return claim;
};

module.exports = {
    adjudicateClaim
};