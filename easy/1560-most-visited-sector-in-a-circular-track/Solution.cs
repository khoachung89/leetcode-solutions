public class Solution
{
    public IList<int> MostVisited(int n, int[] rounds)
    {
        int start = rounds[0], finish = rounds[rounds.Length - 1];
        // Full laps add one visit to every sector, so only the partial
        // stretch from start to finish (walking forward) gets one extra.
        var result = new List<int>();
        if (start <= finish)
        {
            for (int s = start; s <= finish; s++) result.Add(s);
        }
        else
        {
            for (int s = 1; s <= finish; s++) result.Add(s);
            for (int s = start; s <= n; s++) result.Add(s);
        }
        return result;
    }
}
