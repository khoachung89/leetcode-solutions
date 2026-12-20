public class Solution
{
    public int FindSecondMinimumValue(TreeNode root)
    {
        if (root == null) return -1;
        int smallest = root.val; // every parent is the min of its children, so the root is the minimum
        long best = -1;
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (node == null) continue;
            if (node.val > smallest)
            {
                // A candidate; nothing below it can be smaller, so do not go deeper.
                if (best == -1 || node.val < best) best = node.val;
                continue;
            }
            stack.Push(node.left);
            stack.Push(node.right);
        }
        return (int)best;
    }
}
