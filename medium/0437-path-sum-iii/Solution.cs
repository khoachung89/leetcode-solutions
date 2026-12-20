public class Solution
{
    private readonly Dictionary<long, int> seen = new(); // prefix sum on the current path -> count
    private int result;
    private long target;

    public int PathSum(TreeNode root, int targetSum)
    {
        seen.Clear();
        seen[0] = 1; // the empty prefix, so paths that start at the root count
        result = 0;
        target = targetSum;
        Dfs(root, 0);
        return result;
    }

    private void Dfs(TreeNode node, long above)
    {
        if (node == null) return;
        long total = above + node.val; // long: sums can exceed int
        // paths ending here = earlier prefixes equal to total - targetSum
        if (seen.TryGetValue(total - target, out int c)) result += c;
        seen[total] = seen.GetValueOrDefault(total) + 1;
        Dfs(node.left, total);
        Dfs(node.right, total);
        seen[total]--; // leave this path
    }
}
