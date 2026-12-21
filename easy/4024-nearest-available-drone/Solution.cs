public class Solution
{
    public int NearestDrone(int[][] drones, int[] target)
    {
        int best = -1, bestDist = int.MaxValue;
        for (int i = 0; i < drones.Length; i++)
        {
            int dist = Math.Abs(drones[i][0] - target[0]) + Math.Abs(drones[i][1] - target[1]);
            if (dist <= drones[i][2] && dist < bestDist) // strict: ties keep the smaller index
            {
                best = i;
                bestDist = dist;
            }
        }
        return best;
    }
}
