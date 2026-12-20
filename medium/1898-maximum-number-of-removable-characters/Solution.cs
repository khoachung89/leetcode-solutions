public class Solution
{
    public int MaximumRemovals(string s, string p, int[] removable)
    {
        // removedAt[i] = step at which s[i] is removed (removable.Length if never)
        var removedAt = new int[s.Length];
        Array.Fill(removedAt, removable.Length);
        for (int step = 0; step < removable.Length; step++) removedAt[removable[step]] = step;

        bool StillSubsequence(int k)
        {
            int j = 0;
            for (int i = 0; i < s.Length && j < p.Length; i++)
                if (removedAt[i] >= k && s[i] == p[j]) j++;
            return j == p.Length;
        }

        int lo = 0, hi = removable.Length; // answer lies in [lo, hi]
        while (lo < hi)
        {
            int mid = (lo + hi + 1) / 2;
            if (StillSubsequence(mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
}
