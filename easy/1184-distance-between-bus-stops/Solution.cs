public class Solution
{
    public int DistanceBetweenBusStops(int[] distance, int start, int destination)
    {
        int lo = Math.Min(start, destination), hi = Math.Max(start, destination);
        int total = 0, clockwise = 0; // clockwise: the stretch from lo forward to hi
        for (int i = 0; i < distance.Length; i++)
        {
            total += distance[i];
            if (i >= lo && i < hi) clockwise += distance[i];
        }
        return Math.Min(clockwise, total - clockwise); // or the rest of the loop
    }
}
