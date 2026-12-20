public class Solution
{
    public long DistinctNames(string[] ideas)
    {
        // groups[c]: set of suffixes (word without its first letter) that start with letter c
        var groups = new HashSet<string>[26];
        for (int c = 0; c < 26; c++) groups[c] = new HashSet<string>();
        foreach (var w in ideas) groups[w[0] - 'a'].Add(w.Substring(1));
        long total = 0;
        for (int a = 0; a < 26; a++)
        {
            if (groups[a].Count == 0) continue;
            for (int b = a + 1; b < 26; b++)
            {
                if (groups[b].Count == 0) continue;
                long common = 0;
                foreach (var s in groups[a]) if (groups[b].Contains(s)) common++;
                total += 2 * (groups[a].Count - common) * (groups[b].Count - common);
            }
        }
        return total;
    }
}
