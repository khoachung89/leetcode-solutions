public class Solution
{
    public int MaxBalancedShipments(int[] weight)
    {
        int count = 0;
        int best = 0; // largest weight in the shipment being built
        foreach (int w in weight)
        {
            if (w < best)
            {
                // close the shipment here: it ends below its maximum
                count++;
                best = 0;
            }
            else
            {
                best = Math.Max(best, w);
            }
        }
        return count;
    }
}
