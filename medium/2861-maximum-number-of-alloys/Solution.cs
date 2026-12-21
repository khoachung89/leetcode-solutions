public class Solution
{
    public int MaxNumberOfAlloys(int n, int k, int budget, IList<IList<int>> composition,
                                 IList<int> stock, IList<int> cost)
    {
        bool Affordable(IList<int> comp, long alloys)
        {
            long spent = 0;
            for (int j = 0; j < n; j++)
            {
                long lack = comp[j] * alloys - stock[j];
                if (lack > 0)
                {
                    spent += lack * cost[j];
                    if (spent > budget) return false;
                }
            }
            return true;
        }

        long best = 0;
        long hiBound = (long)stock.Min() + budget; // every metal needs at least 1 unit per alloy
        foreach (var comp in composition)
        {
            long lo = best, hi = hiBound; // only an answer above best matters
            while (lo < hi)
            {
                long mid = (lo + hi + 1) / 2;
                if (Affordable(comp, mid)) lo = mid;
                else hi = mid - 1;
            }
            best = lo;
        }
        return (int)best;
    }
}
