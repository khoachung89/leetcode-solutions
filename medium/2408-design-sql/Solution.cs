public class SQL
{
    private sealed class Table
    {
        public int Cols;
        public int NextId = 1;
        // SortedDictionary keeps rows in increasing row id for Exp.
        public SortedDictionary<int, IList<string>> Rows = new SortedDictionary<int, IList<string>>();
    }

    private readonly Dictionary<string, Table> tables = new Dictionary<string, Table>();

    public SQL(IList<string> names, IList<int> columns)
    {
        for (int i = 0; i < names.Count; i++) tables[names[i]] = new Table { Cols = columns[i] };
    }

    public bool Ins(string name, IList<string> row)
    {
        if (!tables.TryGetValue(name, out var t) || row.Count != t.Cols) return false;
        t.Rows[t.NextId++] = row.ToList();
        return true;
    }

    public void Rmv(string name, int rowId)
    {
        if (tables.TryGetValue(name, out var t)) t.Rows.Remove(rowId);
    }

    public string Sel(string name, int rowId, int columnId)
    {
        if (!tables.TryGetValue(name, out var t) || !t.Rows.TryGetValue(rowId, out var row)
            || columnId < 1 || columnId > t.Cols)
            return "<null>";
        return row[columnId - 1];
    }

    public IList<string> Exp(string name)
    {
        if (!tables.TryGetValue(name, out var t)) return new List<string>();
        return t.Rows.Select(kv => kv.Key + "," + string.Join(",", kv.Value)).ToList();
    }
}
