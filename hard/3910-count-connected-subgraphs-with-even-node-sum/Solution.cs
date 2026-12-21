using System.Numerics;

public class Solution
{
    public int EvenSumSubgraphs(int[] nums, int[][] edges)
    {
        int n = nums.Length;
        var adj = new int[n]; // adj[i]: bitmask of the neighbours of i
        foreach (var e in edges)
        {
            adj[e[0]] |= 1 << e[1];
            adj[e[1]] |= 1 << e[0];
        }
        int ones = 0; // bitmask of the nodes whose value is 1
        for (int i = 0; i < n; i++) if (nums[i] == 1) ones |= 1 << i;
        int count = 0;
        for (int mask = 1; mask < 1 << n; mask++)
        {
            if (BitOperations.PopCount((uint)(mask & ones)) % 2 == 1) continue;
            // Flood fill inside mask from its lowest node.
            int reached = mask & -mask;
            int frontier = reached;
            while (frontier != 0)
            {
                int low = frontier & -frontier;
                frontier ^= low;
                int node = BitOperations.TrailingZeroCount(low);
                int fresh = adj[node] & mask & ~reached;
                reached |= fresh;
                frontier |= fresh;
            }
            if (reached == mask) count++;
        }
        return count;
    }
}
