public class Solution
{
    public bool MatchReplacement(string s, string sub, char[][] mappings)
    {
        // can[a, b] is true when character a of sub may turn into character b
        var can = new bool[128, 128];
        foreach (var mp in mappings) can[mp[0], mp[1]] = true;
        int n = s.Length, m = sub.Length;
        for (int i = 0; i + m <= n; i++)
        {
            bool ok = true;
            for (int j = 0; j < m; j++)
            {
                char a = sub[j], b = s[i + j];
                if (a != b && !can[a, b]) { ok = false; break; }
            }
            if (ok) return true;
        }
        return false;
    }
}
