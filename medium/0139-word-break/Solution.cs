public class Solution
{
    public bool WordBreak(string s, IList<string> wordDict)
    {
        var words = new HashSet<string>(wordDict);
        var lengths = words.Select(w => w.Length).Distinct().OrderBy(x => x).ToList();
        int n = s.Length;
        // ok[i] is true when the prefix s[0..i) can be split into dictionary words
        var ok = new bool[n + 1];
        ok[0] = true;
        for (int i = 1; i <= n; i++)
        {
            foreach (int len in lengths)
            {
                if (len > i) break;
                if (ok[i - len] && words.Contains(s.Substring(i - len, len)))
                {
                    ok[i] = true;
                    break;
                }
            }
        }
        return ok[n];
    }
}
