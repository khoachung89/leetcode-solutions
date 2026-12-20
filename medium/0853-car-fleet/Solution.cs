public class Solution
{
    public int CarFleet(int target, int[] position, int[] speed)
    {
        var order = Enumerable.Range(0, position.Length).OrderByDescending(i => position[i]).ToArray(); // closest to the target first
        int fleets = 0;
        long leadDist = 0, leadSpeed = 1; // the fleet ahead; time = dist / speed (0 before any fleet)
        foreach (int i in order)
        {
            long dist = target - position[i];
            // arrives strictly later than the fleet ahead (compare dist/speed > leadDist/leadSpeed exactly)
            if (dist * leadSpeed > leadDist * speed[i])
            {
                fleets++;
                leadDist = dist;
                leadSpeed = speed[i];
            }
            // otherwise it catches up and joins that fleet
        }
        return fleets;
    }
}
