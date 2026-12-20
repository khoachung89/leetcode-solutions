class SQL {
  /**
   * @param {string[]} names
   * @param {number[]} columns
   */
  constructor(names, columns) {
    // name -> { cols, nextId, rows: Map(row id -> row) }; a Map keeps insertion order
    this.tables = new Map();
    names.forEach((name, i) => this.tables.set(name, { cols: columns[i], nextId: 1, rows: new Map() }));
  }

  /** @return {boolean} */
  ins(name, row) {
    const t = this.tables.get(name);
    if (t === undefined || row.length !== t.cols) return false;
    t.rows.set(t.nextId++, row.slice());
    return true;
  }

  /** @return {void} */
  rmv(name, rowId) {
    const t = this.tables.get(name);
    if (t !== undefined) t.rows.delete(rowId);
  }

  /** @return {string} */
  sel(name, rowId, columnId) {
    const t = this.tables.get(name);
    if (t === undefined || !t.rows.has(rowId) || columnId < 1 || columnId > t.cols) return "<null>";
    return t.rows.get(rowId)[columnId - 1];
  }

  /** @return {string[]} */
  exp(name) {
    const t = this.tables.get(name);
    if (t === undefined) return [];
    const out = [];
    for (const [id, row] of t.rows) out.push([String(id), ...row].join(","));
    return out;
  }
}

module.exports = { SQL };
