public class Solution
{
    public int MaxValueOfCoins(IList<IList<int>> piles, int k)
    {
        const int Neg = int.MinValue / 2;
        // dp[j] = best total using exactly j coins from the piles seen so far
        var dp = new int[k + 1];
        Array.Fill(dp, Neg);
        dp[0] = 0;
        foreach (var pile in piles)
        {
            var next = (int[])dp.Clone();
            for (int j = 1; j <= k; j++)
            {
                int taken = 0, limit = Math.Min(pile.Count, j);
                for (int t = 1; t <= limit; t++)
                {
                    taken += pile[t - 1]; // prefix sum of the top t coins
                    if (dp[j - t] != Neg && dp[j - t] + taken > next[j]) next[j] = dp[j - t] + taken;
                }
            }
            dp = next;
        }
        return dp[k];
    }
}
