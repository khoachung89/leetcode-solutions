public class Solution
{
    public int[] GcdValues(int[] nums, long[] queries)
    {
        int mx = nums.Max();
        var freq = new long[mx + 1];
        foreach (int x in nums) freq[x]++;
        // exact[g] = number of pairs whose gcd is exactly g
        var exact = new long[mx + 1];
        for (int g = mx; g >= 1; g--)
        {
            long c = 0;
            for (int m = g; m <= mx; m += g) c += freq[m]; // values divisible by g
            long pairs = c * (c - 1) / 2;                  // pairs whose gcd is a multiple of g
            for (int h = 2 * g; h <= mx; h += g) pairs -= exact[h];
            exact[g] = pairs;
        }
        // prefix[g] = number of pairs with gcd <= g
        var prefix = new long[mx + 1];
        for (int g = 1; g <= mx; g++) prefix[g] = prefix[g - 1] + exact[g];
        // The q-th (0-based) value is the smallest g with prefix[g] > q.
        var answer = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            int lo = 1, hi = mx;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (prefix[mid] > queries[i]) hi = mid; else lo = mid + 1;
            }
            answer[i] = lo;
        }
        return answer;
    }
}
