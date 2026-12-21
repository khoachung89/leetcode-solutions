public class Solution
{
    public int MinOperations(int[] nums, int[] locked, int k)
    {
        int n = nums.Length;
        // A locked index may stay locked only if it holds its value and the prefix up to it is 1..i+1.
        int need = 0, prefixMax = 0;
        for (int i = 0; i < n; i++)
        {
            prefixMax = Math.Max(prefixMax, nums[i]);
            if (locked[i] == 1 && !(nums[i] == i + 1 && prefixMax == i + 1)) need++;
        }
        if (need > k) return -1;
        // Adjacent swaps needed = number of inversions (Fenwick tree, scanning right to left).
        var tree = new int[n + 1];
        int inversions = 0;
        for (int i = n - 1; i >= 0; i--)
        {
            for (int v = nums[i] - 1; v > 0; v -= v & -v) inversions += tree[v];
            for (int v = nums[i]; v <= n; v += v & -v) tree[v]++;
        }
        return inversions + need;
    }
}
