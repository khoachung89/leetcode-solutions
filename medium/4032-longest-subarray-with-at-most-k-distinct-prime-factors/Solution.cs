public class Solution
{
    public int LongestSubarray(int[] nums, int k)
    {
        int limit = nums.Max();
        var spf = new int[limit + 1]; // smallest prime factor sieve
        for (int i = 0; i <= limit; i++) spf[i] = i;
        for (int i = 2; (long)i * i <= limit; i++)
        {
            if (spf[i] != i) continue;
            for (int j = i * i; j <= limit; j += i) if (spf[j] == j) spf[j] = i;
        }
        var factors = new List<int>[nums.Length];
        for (int idx = 0; idx < nums.Length; idx++)
        {
            var list = new List<int>();
            int x = nums[idx];
            while (x > 1)
            {
                int p = spf[x];
                list.Add(p);
                while (x % p == 0) x /= p;
            }
            factors[idx] = list;
        }
        var count = new Dictionary<int, int>(); // prime -> how many window elements have it
        int best = 0, left = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            foreach (int p in factors[right]) count[p] = count.GetValueOrDefault(p) + 1;
            while (count.Count > k)
            {
                foreach (int p in factors[left])
                {
                    if (--count[p] == 0) count.Remove(p);
                }
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
