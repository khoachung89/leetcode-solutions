public class Solution
{
    public IList<IList<string>> DisplayTable(IList<IList<string>> orders)
    {
        var foods = new SortedSet<string>(StringComparer.Ordinal);
        var counts = new SortedDictionary<int, Dictionary<string, int>>(); // table -> food -> count
        foreach (var order in orders)
        {
            int table = int.Parse(order[1]);
            string food = order[2];
            foods.Add(food);
            if (!counts.TryGetValue(table, out var row))
            {
                row = new Dictionary<string, int>();
                counts[table] = row;
            }
            row[food] = row.GetValueOrDefault(food) + 1;
        }
        var result = new List<IList<string>>();
        var header = new List<string> { "Table" };
        header.AddRange(foods);
        result.Add(header);
        foreach (var (table, row) in counts)
        {
            var line = new List<string> { table.ToString() };
            foreach (var f in foods) line.Add(row.GetValueOrDefault(f).ToString());
            result.Add(line);
        }
        return result;
    }
}
