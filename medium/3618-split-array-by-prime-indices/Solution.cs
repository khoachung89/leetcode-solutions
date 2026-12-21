public class Solution
{
    public long SplitArray(int[] nums)
    {
        int n = nums.Length;
        // sieve of Eratosthenes over the indexes 0..n-1
        var composite = new bool[Math.Max(n, 2)];
        composite[0] = composite[1] = true;
        for (int i = 2; (long)i * i < n; i++)
        {
            if (composite[i]) continue;
            for (int j = i * i; j < n; j += i) composite[j] = true;
        }
        long diff = 0; // sum at prime indexes minus sum elsewhere
        for (int idx = 0; idx < n; idx++) diff += composite[idx] ? -(long)nums[idx] : nums[idx];
        return Math.Abs(diff);
    }
}
