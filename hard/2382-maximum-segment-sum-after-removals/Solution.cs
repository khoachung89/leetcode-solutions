public class Solution
{
    private int[] parent;
    private long[] segSum; // sum of the segment whose root is i

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    private int Union(int a, int b)
    {
        int ra = Find(a), rb = Find(b);
        parent[rb] = ra;
        segSum[ra] += segSum[rb];
        return ra;
    }

    public long[] MaximumSegmentSum(int[] nums, int[] removeQueries)
    {
        int n = nums.Length;
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        segSum = new long[n];
        var active = new bool[n]; // has position i been put back yet?
        var answer = new long[n];
        long best = 0;
        // Undo the removals from last to first.
        for (int i = n - 1; i >= 0; i--)
        {
            answer[i] = best;
            int p = removeQueries[i];
            active[p] = true;
            segSum[p] = nums[p];
            int root = p;
            if (p > 0 && active[p - 1]) root = Union(p - 1, root);
            if (p + 1 < n && active[p + 1]) root = Union(root, p + 1);
            best = Math.Max(best, segSum[Find(root)]);
        }
        return answer;
    }
}
