public class Solution
{
    public int SumRootToLeaf(TreeNode root)
    {
        int total = 0;
        // Each entry: a node and the number read on the path above it.
        var stack = new Stack<(TreeNode node, int above)>();
        if (root != null) stack.Push((root, 0));
        while (stack.Count > 0)
        {
            var (node, above) = stack.Pop();
            int cur = above * 2 + node.val; // append this node's bit
            if (node.left == null && node.right == null)
            {
                total += cur;
                continue;
            }
            if (node.left != null) stack.Push((node.left, cur));
            if (node.right != null) stack.Push((node.right, cur));
        }
        return total;
    }
}
