public class Solution
{
    public int SumOfPower(int[] nums)
    {
        const long MOD = 1_000_000_007;
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        long total = 0;
        long s = 0; // weighted sum of minima of groups formed from the earlier elements
        foreach (int v in sorted)
        {
            long x = v % MOD;
            total = (total + x * x % MOD * ((s + x) % MOD)) % MOD;
            s = (2 * s + x) % MOD;
        }
        return (int)total;
    }
}
