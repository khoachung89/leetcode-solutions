public class Solution
{
    public int BagOfTokensScore(int[] tokens, int power)
    {
        var t = (int[])tokens.Clone();
        Array.Sort(t);
        int lo = 0, hi = t.Length - 1, score = 0, best = 0;
        long p = power;
        while (lo <= hi)
        {
            if (p >= t[lo])
            {
                // Buy a point with the cheapest token.
                p -= t[lo++];
                score++;
                best = Math.Max(best, score);
            }
            else if (score > 0 && lo < hi)
            {
                // Sell a point for the most expensive token to afford more cheap ones.
                p += t[hi--];
                score--;
            }
            else
            {
                break;
            }
        }
        return best;
    }
}
