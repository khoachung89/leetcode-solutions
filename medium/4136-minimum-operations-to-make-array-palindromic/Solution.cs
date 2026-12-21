public class Solution
{
    private readonly Dictionary<int, int> parent = new Dictionary<int, int>();

    private int Find(int x)
    {
        if (!parent.ContainsKey(x)) parent[x] = x;
        int root = x;
        while (parent[root] != root) root = parent[root];
        while (parent[x] != root)
        {
            int next = parent[x];
            parent[x] = root; // path compression
            x = next;
        }
        return root;
    }

    public int MinOperations(int[] nums)
    {
        parent.Clear();
        int ops = 0;
        for (int i = 0, j = nums.Length - 1; i < j; i++, j--)
        {
            int a = Find(nums[i]), b = Find(nums[j]);
            if (a != b)
            {
                parent[a] = b; // two value classes must become one: one replacement
                ops++;
            }
        }
        return ops;
    }
}
