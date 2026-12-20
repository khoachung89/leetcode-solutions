/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int SumNumbers(TreeNode root)
    {
        int total = 0;
        var stack = new Stack<(TreeNode node, int above)>(); // node and the number formed above it
        if (root != null) stack.Push((root, 0));
        while (stack.Count > 0)
        {
            var (node, above) = stack.Pop();
            int cur = above * 10 + node.val; // append this digit
            if (node.left == null && node.right == null)
            {
                total += cur; // a leaf finishes one number
                continue;
            }
            if (node.left != null) stack.Push((node.left, cur));
            if (node.right != null) stack.Push((node.right, cur));
        }
        return total;
    }
}
