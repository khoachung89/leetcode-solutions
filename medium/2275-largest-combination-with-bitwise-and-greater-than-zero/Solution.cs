public class Solution
{
    public int LargestCombination(int[] candidates)
    {
        int best = 0;
        // The AND of a group is positive iff some bit is set in every member,
        // so the best group is all numbers sharing the most popular bit.
        for (int bit = 0; bit < 24; bit++) // candidates are at most 10^7 < 2^24
        {
            int count = 0;
            foreach (int x in candidates)
            {
                if (((x >> bit) & 1) == 1) count++;
            }
            best = Math.Max(best, count);
        }
        return best;
    }
}
