public class Solution
{
    public int SumOfLeftLeaves(TreeNode root)
    {
        int total = 0;
        var stack = new Stack<(TreeNode node, bool isLeft)>();
        if (root != null) stack.Push((root, false));
        while (stack.Count > 0)
        {
            var (node, isLeft) = stack.Pop();
            if (node.left == null && node.right == null)
            {
                if (isLeft) total += node.val;
                continue;
            }
            if (node.left != null) stack.Push((node.left, true));
            if (node.right != null) stack.Push((node.right, false));
        }
        return total;
    }
}
