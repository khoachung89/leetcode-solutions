/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool IsSubtree(TreeNode root, TreeNode subRoot)
    {
        // Try every node of root as the top of a copy of subRoot.
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (node == null) continue;
            if (node.val == subRoot.val && Same(node, subRoot)) return true;
            stack.Push(node.left);
            stack.Push(node.right);
        }
        return false;
    }

    // Compare two trees node by node with an explicit stack of pairs.
    private static bool Same(TreeNode a, TreeNode b)
    {
        var stack = new Stack<(TreeNode, TreeNode)>();
        stack.Push((a, b));
        while (stack.Count > 0)
        {
            var (x, y) = stack.Pop();
            if (x == null && y == null) continue;
            if (x == null || y == null || x.val != y.val) return false;
            stack.Push((x.left, y.left));
            stack.Push((x.right, y.right));
        }
        return true;
    }
}
