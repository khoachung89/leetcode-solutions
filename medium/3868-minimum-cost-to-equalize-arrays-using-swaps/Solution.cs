public class Solution
{
    public int MinCost(int[] nums1, int[] nums2)
    {
        var total = new Dictionary<int, int>();
        var inFirst = new Dictionary<int, int>();
        foreach (int x in nums1)
        {
            total[x] = total.GetValueOrDefault(x) + 1;
            inFirst[x] = inFirst.GetValueOrDefault(x) + 1;
        }
        foreach (int x in nums2) total[x] = total.GetValueOrDefault(x) + 1;
        int moves = 0;
        foreach (var (value, c) in total)
        {
            if (c % 2 == 1) return -1; // cannot split this value evenly
            // nums1 must end with c / 2 copies; each surplus copy has to cross once.
            moves += Math.Max(0, inFirst.GetValueOrDefault(value) - c / 2);
        }
        return moves;
    }
}
