public class Solution
{
    public int XorAfterQueries(int[] nums, int[][] queries)
    {
        const long MOD = 1_000_000_007;
        var a = new long[nums.Length];
        for (int i = 0; i < nums.Length; i++) a[i] = nums[i];
        foreach (var q in queries)
        {
            int l = q[0], r = q[1], k = q[2];
            long v = q[3];
            for (int idx = l; idx <= r; idx += k) a[idx] = a[idx] * v % MOD;
        }
        long ans = 0;
        foreach (var x in a) ans ^= x;
        return (int)ans;
    }
}
