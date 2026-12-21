public class Solution
{
    public int MinDifference(int[] nums)
    {
        int n = nums.Length;
        long baseGap = 0;                    // largest gap between two known neighbours
        long loV = long.MaxValue, hiV = 0;   // smallest / largest known value next to a -1
        for (int i = 0; i + 1 < n; i++)
        {
            int a = nums[i], b = nums[i + 1];
            if ((a == -1) != (b == -1))
            {
                long v = Math.Max(a, b);
                loV = Math.Min(loV, v);
                hiV = Math.Max(hiV, v);
            }
            else if (a != -1)
            {
                baseGap = Math.Max(baseGap, Math.Abs((long)a - b));
            }
        }
        if (hiV == 0) return (int)baseGap; // no known value touches a -1

        // runs of -1: (left known value or -1, right known value or -1, length)
        var runs = new List<(long a, long b, int len)>();
        for (int i = 0; i < n;)
        {
            if (nums[i] != -1) { i++; continue; }
            int j = i;
            while (j < n && nums[j] == -1) j++;
            runs.Add((i > 0 ? nums[i - 1] : -1, j < n ? nums[j] : -1, j - i));
            i = j;
        }

        bool Feasible(long d)
        {
            long[] pair = { loV + d, hiV - d }; // the best pair for a bound d
            foreach (var (a, b, len) in runs)
            {
                if (a == -1 && b == -1) continue;
                if (a == -1 || b == -1)
                {
                    long v = a == -1 ? b : a;
                    if (Math.Min(Math.Abs(v - pair[0]), Math.Abs(v - pair[1])) > d) return false;
                    continue;
                }
                bool ok = false;
                foreach (long z1 in pair)
                    foreach (long z2 in pair)
                    {
                        if (len == 1 && z1 != z2) continue;
                        if (Math.Abs(a - z1) <= d && Math.Abs(b - z2) <= d && Math.Abs(z1 - z2) <= d) ok = true;
                    }
                if (!ok) return false;
            }
            return true;
        }

        long lo = baseGap, hi = Math.Max(baseGap, hiV - loV);
        while (lo < hi)
        {
            long mid = (lo + hi) / 2;
            if (Feasible(mid)) hi = mid;
            else lo = mid + 1;
        }
        return (int)lo;
    }
}
