/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode ReverseOddLevels(TreeNode root)
    {
        // Walk mirror-image pairs of nodes; on an odd level the two values trade places.
        var stack = new Stack<(TreeNode a, TreeNode b, int level)>();
        if (root != null) stack.Push((root.left, root.right, 1));
        while (stack.Count > 0)
        {
            var (a, b, level) = stack.Pop();
            if (a == null || b == null) continue; // perfect tree: both are null together
            if (level % 2 == 1) (a.val, b.val) = (b.val, a.val);
            stack.Push((a.left, b.right, level + 1));
            stack.Push((a.right, b.left, level + 1));
        }
        return root;
    }
}
