public class Solution
{
    public long MinimumMoney(int[][] transactions)
    {
        long loss = 0; // total money lost by all losing transactions
        long extra = 0; // the largest money that must be in hand for the transaction placed last
        foreach (var t in transactions)
        {
            int cost = t[0], back = t[1];
            if (cost > back)
            {
                loss += cost - back;
                extra = Math.Max(extra, back);
            }
            else
            {
                extra = Math.Max(extra, cost);
            }
        }
        return loss + extra;
    }
}
