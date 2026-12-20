public class Solution
{
    public int MaximumBags(int[] capacity, int[] rocks, int additionalRocks)
    {
        int n = capacity.Length;
        var need = new int[n];
        for (int i = 0; i < n; i++) need[i] = capacity[i] - rocks[i];
        Array.Sort(need);
        int full = 0;
        foreach (int x in need) // cheapest bags first
        {
            if (x > additionalRocks) break;
            additionalRocks -= x;
            full++;
        }
        return full;
    }
}
