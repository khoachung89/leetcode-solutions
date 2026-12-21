public class Solution
{
    public int LongestBalanced(string s)
    {
        int n = s.Length, best = 0;

        // 1) one distinct letter: the longest run of equal letters
        int run = 0;
        for (int i = 0; i < n; i++)
        {
            run = i > 0 && s[i - 1] == s[i] ? run + 1 : 1;
            best = Math.Max(best, run);
        }

        // 2) exactly two letters x, y (the third letter absent):
        //    equal prefix values of (cx - cy, cz) mean equal x/y counts and no z between
        long W = 2L * n + 1;
        foreach (var (x, y) in new[] { ('a', 'b'), ('a', 'c'), ('b', 'c') })
        {
            var first = new Dictionary<long, int> { [(long)n * (n + 1)] = -1 }; // key of (0, 0)
            int cx = 0, cy = 0, cz = 0;
            for (int i = 0; i < n; i++)
            {
                char ch = s[i];
                if (ch == x) cx++;
                else if (ch == y) cy++;
                else cz++;
                long key = (long)(cx - cy + n) * (n + 1) + cz;
                if (first.TryGetValue(key, out int at)) best = Math.Max(best, i - at);
                else first[key] = i;
            }
        }

        // 3) all three letters: equal prefix values of (ca - cb, cb - cc)
        var all = new Dictionary<long, int> { [n * W + n] = -1 }; // key of (0, 0)
        int ca = 0, cb = 0, cc = 0;
        for (int i = 0; i < n; i++)
        {
            char ch = s[i];
            if (ch == 'a') ca++;
            else if (ch == 'b') cb++;
            else cc++;
            long key = (ca - cb + n) * W + (cb - cc + n);
            if (all.TryGetValue(key, out int at)) best = Math.Max(best, i - at);
            else all[key] = i;
        }
        return best;
    }
}
