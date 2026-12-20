/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int MaxPathSum(TreeNode root)
    {
        // Collect nodes so that every child comes before its parent (reversed pre-order).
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

        var gain = new Dictionary<TreeNode, int>(); // node -> best downward path sum from it
        int best = root.val;
        for (int i = order.Count - 1; i >= 0; i--)
        {
            var node = order[i];
            int left = node.left != null ? Math.Max(gain[node.left], 0) : 0; // drop a branch that only hurts
            int right = node.right != null ? Math.Max(gain[node.right], 0) : 0;
            best = Math.Max(best, node.val + left + right); // path that bends at this node
            gain[node] = node.val + Math.Max(left, right); // parent may extend only one side
        }
        return best;
    }
}
