public class Solution
{
    public int MaxAncestorDiff(TreeNode root)
    {
        int best = 0;
        // Each entry: a node and the smallest / largest value on the path from the root to it.
        var stack = new Stack<(TreeNode node, int lo, int hi)>();
        if (root != null) stack.Push((root, root.val, root.val));
        while (stack.Count > 0)
        {
            var (node, lo, hi) = stack.Pop();
            lo = Math.Min(lo, node.val);
            hi = Math.Max(hi, node.val);
            best = Math.Max(best, hi - lo);
            if (node.left != null) stack.Push((node.left, lo, hi));
            if (node.right != null) stack.Push((node.right, lo, hi));
        }
        return best;
    }
}
