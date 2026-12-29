/* The part of the Cloudflare D1 interface that the server uses, on top of SQLite compiled to WebAssembly. */
const execute = (db, sql, values) => {
  const statement = db.prepare(sql);
  try {
    statement.bind(values.map(v => (v instanceof ArrayBuffer ? new Uint8Array(v) : (v ?? null))));
    const results = [];
    while (statement.step()) results.push(statement.getAsObject());
    return { success: true, results, meta: { changes: db.getRowsModified() } };
  } finally {
    statement.free();
  }
};

const isWrite = sql => !/^\s*select/i.test(sql);

const createD1 = (db, onWrite = () => {}) => {
  const run = (sql, values) => {
    const result = execute(db, sql, values);
    if (isWrite(sql)) onWrite();
    return result;
  };
  const statement = (sql, values = []) => ({
    sql,
    values,
    bind: (...next) => statement(sql, next),
    run: async () => run(sql, values),
    all: async () => run(sql, values),
    first: async () => run(sql, values).results[0] ?? null,
  });
  return {
    prepare: sql => statement(sql),
    // All or nothing, as in D1: the double-booking check relies on the rollback
    async batch(list) {
      db.run('BEGIN');
      try {
        const results = list.map(({ sql, values }) => execute(db, sql, values));
        db.run('COMMIT');
        onWrite();
        return results;
      } catch (error) {
        db.run('ROLLBACK');
        throw error;
      }
    },
  };
};

export { createD1 };
