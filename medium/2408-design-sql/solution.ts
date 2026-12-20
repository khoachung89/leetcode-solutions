interface Table {
  cols: number;
  nextId: number;
  rows: Map<number, string[]>; // a Map keeps insertion order, i.e. increasing row id
}

export class SQL {
  private tables = new Map<string, Table>();

  constructor(names: string[], columns: number[]) {
    names.forEach((name, i) => this.tables.set(name, { cols: columns[i], nextId: 1, rows: new Map() }));
  }

  ins(name: string, row: string[]): boolean {
    const t = this.tables.get(name);
    if (t === undefined || row.length !== t.cols) return false;
    t.rows.set(t.nextId++, row.slice());
    return true;
  }

  rmv(name: string, rowId: number): void {
    const t = this.tables.get(name);
    if (t !== undefined) t.rows.delete(rowId);
  }

  sel(name: string, rowId: number, columnId: number): string {
    const t = this.tables.get(name);
    if (t === undefined || !t.rows.has(rowId) || columnId < 1 || columnId > t.cols) return "<null>";
    return (t.rows.get(rowId) as string[])[columnId - 1];
  }

  exp(name: string): string[] {
    const t = this.tables.get(name);
    if (t === undefined) return [];
    const out: string[] = [];
    for (const [id, row] of t.rows) out.push([String(id), ...row].join(","));
    return out;
  }
}
