public class Solution
{
    public bool IsUnivalTree(TreeNode root)
    {
        // Every node must hold the root's value.
        int target = root.val;
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (node == null) continue;
            if (node.val != target) return false;
            stack.Push(node.left);
            stack.Push(node.right);
        }
        return true;
    }
}
