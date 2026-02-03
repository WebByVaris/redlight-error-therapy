function triggerDbErrors() {
    const tableNames = ['users', 'transactions', 'audit_logs', 'permissions', 'api_keys'];

    console.error("SQL Injection Detected: Blocked query SELECT * FROM users WHERE admin = 1 --");
    console.error("PostgresConnectionError: FATAL: remaining connection slots are reserved for non-replication superuser connections");
    console.error("Deadlock found when trying to get lock; try restarting transaction");
    console.error("QueryTimeoutError: Query execution exceeded 15000ms limit");
    console.error(`ForeignKeyConstraintViolation: insert or update on table "${tableNames[Math.floor(Math.random() * tableNames.length)]}" violates foreign key constraint "fk_user_id"`);

    try {
        throw new Error("SequelizeConnectionRefusedError: connect ECONNREFUSED 127.0.0.1:5432");
    } catch (e) {
        console.error(e);
    }

    console.groupCollapsed("Data Integrity verify");
    console.error("CHECKSUM MISMATCH: Block 839210 sector 4");
    console.error("Index corruption detected in 'idx_created_at'. Please REINDEX.");
    console.groupEnd();
}
