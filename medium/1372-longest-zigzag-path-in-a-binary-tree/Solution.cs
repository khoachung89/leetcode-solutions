/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int LongestZigZag(TreeNode root)
    {
        // Each entry: (node, a, b) where a = length of the zigzag that reached the node
        // by a left step, b = length of the one that reached it by a right step.
        int best = 0;
        var stack = new Stack<(TreeNode node, int a, int b)>();
        stack.Push((root, 0, 0));
        while (stack.Count > 0)
        {
            var (node, a, b) = stack.Pop();
            if (node == null) continue;
            best = Math.Max(best, Math.Max(a, b));
            // Stepping left continues a path whose last step was right, and vice versa;
            // the other option starts a fresh path of length 1.
            if (node.left != null) stack.Push((node.left, b + 1, 0));
            if (node.right != null) stack.Push((node.right, 0, a + 1));
        }
        return best;
    }
}
