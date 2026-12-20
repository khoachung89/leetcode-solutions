public class Solution
{
    public int LongestWPI(int[] hours)
    {
        // Score +1 for a tiring day (> 8 hours), -1 otherwise; longest interval with a positive sum.
        var first = new Dictionary<int, int>(); // prefix score -> first index where it appeared
        int score = 0, best = 0;
        for (int i = 0; i < hours.Length; i++)
        {
            score += hours[i] > 8 ? 1 : -1;
            if (score > 0)
            {
                best = i + 1; // the whole prefix works
            }
            else if (first.TryGetValue(score - 1, out int j))
            {
                // Prefix sums move by 1 per step, so score - 1 is the earliest smaller prefix.
                best = Math.Max(best, i - j);
            }
            if (!first.ContainsKey(score)) first[score] = i;
        }
        return best;
    }
}
