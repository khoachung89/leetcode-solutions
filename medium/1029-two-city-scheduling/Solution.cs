public class Solution
{
    public int TwoCitySchedCost(int[][] costs)
    {
        // Sort by how much cheaper city A is than city B (a - b ascending).
        var order = costs.OrderBy(c => c[0] - c[1]).ToArray();
        int n = costs.Length / 2, total = 0;
        // The first half goes to A, the second half to B.
        for (int i = 0; i < order.Length; i++) total += i < n ? order[i][0] : order[i][1];
        return total;
    }
}
