public class Solution
{
    public int MinimumIndex(int[] capacity, int itemSize)
    {
        int best = -1;
        for (int i = 0; i < capacity.Length; i++)
        {
            // Strict < keeps the smallest index among equal capacities.
            if (capacity[i] >= itemSize && (best == -1 || capacity[i] < capacity[best])) best = i;
        }
        return best;
    }
}
