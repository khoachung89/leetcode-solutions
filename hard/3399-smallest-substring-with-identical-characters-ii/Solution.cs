public class Solution
{
    public int MinLength(string s, int numOps)
    {
        int n = s.Length;
        var runs = new List<int>(); // lengths of the blocks of equal characters
        for (int i = 0; i < n;)
        {
            int j = i;
            while (j < n && s[j] == s[i]) j++;
            runs.Add(j - i);
            i = j;
        }

        bool Feasible(int m)
        {
            if (m == 1)
            {
                // the string must alternate; compare with "0101..." and with "1010..."
                int diff = 0;
                for (int i = 0; i < n; i++) if (s[i] - '0' != i % 2) diff++;
                return Math.Min(diff, n - diff) <= numOps;
            }
            // a run of length L needs L / (m + 1) flips to break it into pieces of at most m
            long ops = 0;
            foreach (int len in runs) ops += len / (m + 1);
            return ops <= numOps;
        }

        int lo = 1, hi = n;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (Feasible(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
