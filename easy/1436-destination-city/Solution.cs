public class Solution
{
    public string DestCity(IList<IList<string>> paths)
    {
        // The destination is the only city that never appears as a starting point.
        var starts = new HashSet<string>();
        foreach (var p in paths) starts.Add(p[0]);
        foreach (var p in paths)
            if (!starts.Contains(p[1])) return p[1];
        return "";
    }
}
