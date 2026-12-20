public class Solution
{
    public bool HasPathSum(TreeNode root, int targetSum)
    {
        // Each entry: a node and the amount still needed when we arrive at it.
        var stack = new Stack<(TreeNode node, int need)>();
        if (root != null) stack.Push((root, targetSum));
        while (stack.Count > 0)
        {
            var (node, before) = stack.Pop();
            int need = before - node.val;
            if (node.left == null && node.right == null && need == 0) return true;
            if (node.right != null) stack.Push((node.right, need));
            if (node.left != null) stack.Push((node.left, need));
        }
        return false;
    }
}
