public class Solution
{
    public long MaxAlternatingSum(int[] nums, int k)
    {
        int n = nums.Length;
        int top = nums.Max();
        // Fenwick trees for prefix maximum, indexed by value:
        // lowTree at value v holds the best "down" sum ending with value v,
        // highTree at index top + 1 - v holds the best "up" sum ending with value v.
        var lowTree = new long[top + 1];
        var highTree = new long[top + 1];
        var up = new long[n];   // last step rising (or a single element)
        var down = new long[n]; // last step falling (or a single element)
        long best = 0;
        for (int i = 0; i < n; i++)
        {
            int j = i - k; // index j becomes usable as a predecessor once i - j >= k
            if (j >= 0)
            {
                Update(lowTree, nums[j], down[j], top);
                Update(highTree, top + 1 - nums[j], up[j], top);
            }
            int v = nums[i];
            up[i] = v + Query(lowTree, v - 1);       // predecessor value < v
            down[i] = v + Query(highTree, top - v);  // predecessor value > v
            best = Math.Max(best, Math.Max(up[i], down[i]));
        }
        return best;
    }

    private static void Update(long[] tree, int i, long val, int top)
    {
        for (; i <= top; i += i & -i) if (tree[i] < val) tree[i] = val;
    }

    private static long Query(long[] tree, int i)
    {
        long best = 0;
        for (; i > 0; i -= i & -i) if (tree[i] > best) best = tree[i];
        return best;
    }
}
