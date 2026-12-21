public class Solution
{
    public long FindMaximumElegance(int[][] items, int k)
    {
        var sorted = items.OrderByDescending(it => it[0]).ToArray();
        var seen = new HashSet<int>();
        var spare = new Stack<int>(); // profits of chosen items whose category was already covered; smallest on top
        long total = 0;
        for (int i = 0; i < k; i++)
        {
            int profit = sorted[i][0], cat = sorted[i][1];
            total += profit;
            if (!seen.Add(cat)) spare.Push(profit);
        }
        long best = total + (long)seen.Count * seen.Count;
        for (int i = k; i < sorted.Length; i++)
        {
            if (spare.Count == 0) break; // every chosen item is the only one of its category
            int profit = sorted[i][0], cat = sorted[i][1];
            if (seen.Contains(cat)) continue; // a new item of a known category cannot raise the distinct count
            // Swap the cheapest duplicate for this new category.
            total += profit - spare.Pop();
            seen.Add(cat);
            best = Math.Max(best, total + (long)seen.Count * seen.Count);
        }
        return best;
    }
}
