public class Solution
{
    public long MaxRatings(int[][] units)
    {
        if (units[0].Length == 1)
        {
            // Giving away the only unit drops a device to 0: never worth it.
            long s = 0;
            foreach (var row in units) s += row[0];
            return s;
        }
        long smallest = long.MaxValue, sumSecond = 0, minSecond = long.MaxValue;
        foreach (var row in units)
        {
            int a = int.MaxValue, b = int.MaxValue; // two smallest units of this device
            foreach (int x in row)
            {
                if (x < a) { b = a; a = x; } else if (x < b) b = x;
            }
            smallest = Math.Min(smallest, a);
            sumSecond += b;
            minSecond = Math.Min(minSecond, b);
        }
        // All devices but one sink give away their smallest unit; the sink collects
        // the overall smallest unit.
        return smallest + sumSecond - minSecond;
    }
}
