public class Solution
{
    public int MinOperations(int[] nums, int k)
    {
        // cost[p, r]: steps to give every index of parity p the remainder r
        var cost = new int[2, k];
        for (int i = 0; i < nums.Length; i++)
        {
            int rem = nums[i] % k;
            for (int r = 0; r < k; r++)
            {
                int d = Math.Abs(rem - r);
                cost[i % 2, r] += Math.Min(d, k - d); // move up or down around the residue circle
            }
        }
        // the two remainders must differ: try every pair x != y
        int best = int.MaxValue;
        for (int x = 0; x < k; x++)
            for (int y = 0; y < k; y++)
                if (x != y) best = Math.Min(best, cost[0, x] + cost[1, y]);
        return best;
    }
}
