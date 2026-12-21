public class Solution
{
    public int MinTime(string s, int[] order, int k)
    {
        int n = s.Length;
        long total = (long)n * (n + 1) / 2;
        if (total < k) return -1;

        long ValidCount(int t)
        {
            var star = new bool[n];
            for (int i = 0; i <= t; i++) star[order[i]] = true;
            long free = 0; // substrings with no star
            long run = 0;
            for (int i = 0; i < n; i++)
            {
                if (star[i]) run = 0;
                else free += ++run;
            }
            return total - free;
        }

        int lo = 0, hi = n - 1;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (ValidCount(mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
