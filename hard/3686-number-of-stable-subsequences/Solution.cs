public class Solution
{
    public int CountStableSubsequences(int[] nums)
    {
        const long MOD = 1_000_000_007;
        // one[p]: ends in parity p with a run of 1; two[p]: the last two elements both have parity p
        var one = new long[2];
        var two = new long[2];
        foreach (int x in nums)
        {
            int p = x & 1, q = 1 - p;
            long addOne = (one[q] + two[q] + 1) % MOD;
            long addTwo = one[p];
            one[p] = (one[p] + addOne) % MOD;
            two[p] = (two[p] + addTwo) % MOD;
        }
        return (int)((one[0] + one[1] + two[0] + two[1]) % MOD);
    }
}
