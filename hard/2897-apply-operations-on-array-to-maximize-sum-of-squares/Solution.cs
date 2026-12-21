public class Solution
{
    public int MaxSum(IList<int> nums, int k)
    {
        const long MOD = 1_000_000_007;
        var cnt = new int[31]; // how many numbers have each bit set
        foreach (int x in nums)
            for (int b = 0; b < 31; b++)
                if (((x >> b) & 1) == 1) cnt[b]++;
        long total = 0;
        for (int t = 0; t < k; t++)
        {
            long v = 0;
            for (int b = 0; b < 31; b++) // build the largest number the bits still allow
            {
                if (cnt[b] > 0)
                {
                    cnt[b]--;
                    v |= 1L << b;
                }
            }
            v %= MOD;
            total = (total + v * v) % MOD;
        }
        return (int)total;
    }
}
