public class Solution
{
    public int SumOfGoodSubsequences(int[] nums)
    {
        const long MOD = 1_000_000_007;
        int maxV = 0;
        foreach (int x in nums) maxV = Math.Max(maxV, x);
        // cnt[v] = number of good subsequences ending with value v, sm[v] = their element total
        var cnt = new long[maxV + 2];
        var sm = new long[maxV + 2];
        long total = 0;
        foreach (int x in nums)
        {
            long lc = x > 0 ? cnt[x - 1] : 0, ls = x > 0 ? sm[x - 1] : 0;
            long c = (1 + lc + cnt[x + 1]) % MOD;
            long s = (ls + sm[x + 1] + x * c) % MOD;
            cnt[x] = (cnt[x] + c) % MOD;
            sm[x] = (sm[x] + s) % MOD;
            total = (total + s) % MOD;
        }
        return (int)total;
    }
}
