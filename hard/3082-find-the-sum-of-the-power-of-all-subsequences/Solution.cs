public class Solution
{
    public int SumOfPower(int[] nums, int k)
    {
        const long MOD = 1_000_000_007;
        // ways[s]: over pairs (outer subsequence, inner subset of it), how many have inner sum s
        var ways = new long[k + 1];
        ways[0] = 1;
        foreach (int x in nums)
        {
            for (int s = k; s >= 0; s--)
            {
                // x outside the outer one, or in it but not in the inner subset: 2 ways
                // x in both: comes from inner sum s - x
                ways[s] = (2 * ways[s] + (s >= x ? ways[s - x] : 0)) % MOD;
            }
        }
        return (int)ways[k];
    }
}
