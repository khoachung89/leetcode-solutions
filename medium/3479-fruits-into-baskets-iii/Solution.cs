public class Solution
{
    public int NumOfUnplacedFruits(int[] fruits, int[] baskets)
    {
        int n = baskets.Length, size = 1;
        while (size < n) size *= 2;
        var tree = new int[2 * size]; // max segment tree; leaves hold capacities
        for (int i = 0; i < n; i++) tree[size + i] = baskets[i];
        for (int v = size - 1; v > 0; v--) tree[v] = Math.Max(tree[2 * v], tree[2 * v + 1]);
        int unplaced = 0;
        foreach (int f in fruits)
        {
            if (tree[1] < f)
            {
                unplaced++;
                continue;
            }
            int u = 1;
            while (u < size) u = tree[2 * u] >= f ? 2 * u : 2 * u + 1; // leftmost leaf >= f
            tree[u] = 0; // basket used
            for (u >>= 1; u > 0; u >>= 1) tree[u] = Math.Max(tree[2 * u], tree[2 * u + 1]);
        }
        return unplaced;
    }
}
