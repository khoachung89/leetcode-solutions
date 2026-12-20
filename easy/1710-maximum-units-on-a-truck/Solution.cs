public class Solution
{
    public int MaximumUnits(int[][] boxTypes, int truckSize)
    {
        // Take the boxes that carry the most units first.
        var sorted = boxTypes.OrderByDescending(b => b[1]);
        int total = 0;
        foreach (var box in sorted)
        {
            int take = Math.Min(box[0], truckSize);
            total += take * box[1];
            truckSize -= take;
            if (truckSize == 0) break;
        }
        return total;
    }
}
