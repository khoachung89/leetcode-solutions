/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int DiameterOfBinaryTree(TreeNode root)
    {
        // Iterative post-order: depth(node) = edges on the longest downward path + 1.
        var depth = new Dictionary<TreeNode, int>();
        int Get(TreeNode node) => node == null ? 0 : depth[node];
        int best = 0;
        var stack = new Stack<(TreeNode node, bool childrenDone)>();
        if (root != null) stack.Push((root, false));
        while (stack.Count > 0)
        {
            var (node, childrenDone) = stack.Pop();
            if (childrenDone)
            {
                int left = Get(node.left), right = Get(node.right);
                best = Math.Max(best, left + right); // longest path bending at this node
                depth[node] = 1 + Math.Max(left, right);
            }
            else
            {
                stack.Push((node, true));
                if (node.left != null) stack.Push((node.left, false));
                if (node.right != null) stack.Push((node.right, false));
            }
        }
        return best;
    }
}
