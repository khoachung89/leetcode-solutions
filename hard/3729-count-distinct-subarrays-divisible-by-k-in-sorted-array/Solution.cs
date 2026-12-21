public class Solution
{
    public long NumGoodSubarrays(int[] nums, int k)
    {
        // all good subarrays by position
        var freq = new Dictionary<long, long> { [0] = 1 };
        long pre = 0, total = 0;
        foreach (int x in nums)
        {
            pre = (pre + x) % k;
            long f = freq.GetValueOrDefault(pre);
            total += f;
            freq[pre] = f + 1;
        }
        // only runs of one equal value repeat: v repeated L times appears
        // c - L + 1 times inside a block of c copies, but counts once
        int n = nums.Length, i = 0;
        while (i < n)
        {
            int j = i;
            while (j < n && nums[j] == nums[i]) j++;
            long c = j - i, v = nums[i];
            for (long len = 1; len <= c; len++)
            {
                if (v * len % k == 0) total -= c - len;
            }
            i = j;
        }
        return total;
    }
}
