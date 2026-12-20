public class Solution
{
    public int MaxProduct(TreeNode root)
    {
        // Preorder with an explicit stack; reversed, it lists children before parents.
        var order = new List<TreeNode>();
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            order.Add(node);
            if (node.left != null) stack.Push(node.left);
            if (node.right != null) stack.Push(node.right);
        }
        var sums = new Dictionary<TreeNode, long>(ReferenceEqualityComparer.Instance);
        for (int i = order.Count - 1; i >= 0; i--)
        {
            var node = order[i];
            long s = node.val;
            if (node.left != null) s += sums[node.left];
            if (node.right != null) s += sums[node.right];
            sums[node] = s;
        }
        long total = sums[root];
        long best = 0;
        foreach (var node in order)
        {
            if (node == root) continue;
            long s = sums[node];
            best = Math.Max(best, s * (total - s)); // at most about 6.3e16, fits in long
        }
        return (int)(best % 1_000_000_007L);
    }
}
