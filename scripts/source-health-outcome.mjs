export function sourceHealthOutcome(report, { monitor = false, expectedRevision } = {}) {
 const { summary } = report;
 if (summary.unsafe) return { status: 'failure', reason: 'destination-unsafe' };
 if (summary.auditUnavailable || (monitor && summary.reachable === 0)) return { status: 'failure', reason: 'audit-unavailable' };
 if (monitor && (report.scope?.kind !== 'inventory' || report.sourceWorkingTreeDirty !== false
  || (expectedRevision !== undefined && report.sourceRevision !== expectedRevision))) {
  return { status: 'failure', reason: 'inventory-provenance' };
 }
 if (summary.anomalies) return { status: monitor ? 'warning' : 'failure', reason: 'source-anomalies' };
 return { status: 'success' };
}
