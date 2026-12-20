public class Solution
{
    public int CountOrders(int n)
    {
        // Order i can be inserted into the 2(i-1) earlier events in i(2i-1) ways.
        const long MOD = 1_000_000_007;
        long ans = 1;
        for (long i = 2; i <= n; i++)
        {
            ans = ans * (i * (2 * i - 1) % MOD) % MOD;
        }
        return (int)ans;
    }
}
