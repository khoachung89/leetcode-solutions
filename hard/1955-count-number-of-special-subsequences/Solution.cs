public class Solution
{
    public int CountSpecialSubsequences(int[] nums)
    {
        const long MOD = 1_000_000_007;
        // end0 / end01 / end012: subsequences of the form 0+, 0+1+, 0+1+2+
        long end0 = 0, end01 = 0, end012 = 0;
        foreach (int x in nums)
        {
            if (x == 0) end0 = (2 * end0 + 1) % MOD;
            else if (x == 1) end01 = (2 * end01 + end0) % MOD;
            else end012 = (2 * end012 + end01) % MOD;
        }
        return (int)end012;
    }
}
