using System.Text;

public class Solution
{
    private readonly Dictionary<string, List<char>> tops = new();
    private readonly HashSet<string> failed = new(); // rows already known to be dead ends

    public bool PyramidTransition(string bottom, IList<string> allowed)
    {
        foreach (var p in allowed)
        {
            var key = p.Substring(0, 2);
            if (!tops.TryGetValue(key, out var list)) tops[key] = list = new List<char>();
            list.Add(p[2]);
        }
        return Solve(bottom);
    }

    private bool Solve(string row)
    {
        if (row.Length == 1) return true;
        if (failed.Contains(row)) return false;
        if (Build(row, 0, new StringBuilder())) return true;
        failed.Add(row);
        return false;
    }

    // Build every possible next row, one block at a time.
    private bool Build(string row, int i, StringBuilder next)
    {
        if (i == row.Length - 1) return Solve(next.ToString());
        if (!tops.TryGetValue(row.Substring(i, 2), out var options)) return false;
        foreach (var c in options)
        {
            next.Append(c);
            if (Build(row, i + 1, next)) return true;
            next.Length--;
        }
        return false;
    }
}
