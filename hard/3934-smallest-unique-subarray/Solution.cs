public class Solution
{
    const long Mod1 = 1_000_000_007, Mod2 = 998_244_353;
    const long Base1 = 100_003, Base2 = 100_019;

    public int SmallestUniqueSubarray(int[] nums)
    {
        int n = nums.Length;
        var h1 = new long[n + 1];
        var h2 = new long[n + 1];
        var p1 = new long[n + 1];
        var p2 = new long[n + 1];
        p1[0] = p2[0] = 1;
        for (int i = 0; i < n; i++)
        {
            h1[i + 1] = (h1[i] * Base1 + nums[i]) % Mod1;
            h2[i + 1] = (h2[i] * Base2 + nums[i]) % Mod2;
            p1[i + 1] = p1[i] * Base1 % Mod1;
            p2[i + 1] = p2[i] * Base2 % Mod2;
        }
        bool HasUnique(int len)
        {
            var counts = new Dictionary<long, int>();
            for (int i = 0; i + len <= n; i++)
            {
                long a = ((h1[i + len] - h1[i] * p1[len]) % Mod1 + Mod1) % Mod1;
                long b = ((h2[i + len] - h2[i] * p2[len]) % Mod2 + Mod2) % Mod2;
                long key = a * Mod2 + b;
                counts[key] = counts.GetValueOrDefault(key) + 1;
            }
            foreach (int v in counts.Values) if (v == 1) return true;
            return false;
        }
        // a unique window stays unique when extended, so the answer is monotone
        int lo = 1, hi = n;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (HasUnique(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
