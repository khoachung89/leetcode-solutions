public class Solution
{
    public int GetMoneyAmount(int n)
    {
        // cost[lo, hi]: money that guarantees a win when the number is in lo..hi.
        var cost = new int[n + 2, n + 2];
        for (int length = 2; length <= n; length++)
        {
            for (int lo = 1; lo + length - 1 <= n; lo++)
            {
                int hi = lo + length - 1;
                int best = int.MaxValue;
                for (int guess = lo; guess <= hi; guess++)
                {
                    // We pay `guess`, then the adversary sends us to the worse side.
                    int worst = guess + Math.Max(cost[lo, guess - 1], cost[guess + 1, hi]);
                    if (worst < best) best = worst;
                }
                cost[lo, hi] = best;
            }
        }
        return cost[1, n];
    }
}
