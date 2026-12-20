public class TreeAncestor
{
    private readonly int levels;
    private readonly int[][] up; // up[j][v]: ancestor 2^j steps above v, or -1

    public TreeAncestor(int n, int[] parent)
    {
        levels = Math.Max(1, 32 - System.Numerics.BitOperations.LeadingZeroCount((uint)n));
        up = new int[levels][];
        up[0] = (int[])parent.Clone();
        for (int j = 1; j < levels; j++)
        {
            var prev = up[j - 1];
            up[j] = new int[n];
            for (int v = 0; v < n; v++) up[j][v] = prev[v] == -1 ? -1 : prev[prev[v]];
        }
    }

    public int GetKthAncestor(int node, int k)
    {
        for (int j = 0; k != 0 && node != -1; j++, k >>= 1)
        {
            if (j >= levels) return -1; // k is larger than any possible depth
            if ((k & 1) != 0) node = up[j][node]; // take the jump for this set bit of k
        }
        return node;
    }
}
