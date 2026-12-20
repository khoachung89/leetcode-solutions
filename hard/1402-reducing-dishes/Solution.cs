public class Solution
{
    public int MaxSatisfaction(int[] satisfaction)
    {
        // Take dishes from the most satisfying down. Adding a dish to the front of the chosen
        // set shifts every chosen dish one slot later, so the total grows by the sum of the
        // chosen values (new one included). Keep going while that sum is positive.
        int[] sorted = (int[])satisfaction.Clone();
        Array.Sort(sorted);
        int total = 0, suffix = 0;
        for (int i = sorted.Length - 1; i >= 0; i--)
        {
            suffix += sorted[i];
            if (suffix <= 0) break;
            total += suffix;
        }
        return total;
    }
}
