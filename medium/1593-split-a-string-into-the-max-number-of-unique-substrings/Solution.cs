public class Solution
{
    private string s = "";
    private readonly HashSet<string> used = new();
    private int best;

    public int MaxUniqueSplit(string s)
    {
        this.s = s;
        used.Clear();
        best = 0;
        Dfs(0, 0);
        return best;
    }

    private void Dfs(int start, int count)
    {
        int n = s.Length;
        // even one piece per remaining character cannot beat best
        if (count + (n - start) <= best) return;
        if (start == n) { best = count; return; }
        for (int end = start + 1; end <= n; end++)
        {
            string piece = s.Substring(start, end - start);
            if (used.Add(piece))
            {
                Dfs(end, count + 1);
                used.Remove(piece);
            }
        }
    }
}
