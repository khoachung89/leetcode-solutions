public class Solution
{
    public int RangeSumBST(TreeNode root, int low, int high)
    {
        int total = 0;
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (node == null) continue;
            if (node.val < low) stack.Push(node.right); // the whole left subtree is even smaller
            else if (node.val > high) stack.Push(node.left); // the whole right subtree is even larger
            else
            {
                total += node.val;
                stack.Push(node.left);
                stack.Push(node.right);
            }
        }
        return total;
    }
}
