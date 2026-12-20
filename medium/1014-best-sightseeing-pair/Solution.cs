public class Solution
{
    public int MaxScoreSightseeingPair(int[] values)
    {
        int bestLeft = values[0]; // max of values[i] + i over i < j
        int best = 0;
        for (int j = 1; j < values.Length; j++)
        {
            best = Math.Max(best, bestLeft + values[j] - j);
            bestLeft = Math.Max(bestLeft, values[j] + j);
        }
        return best;
    }
}
