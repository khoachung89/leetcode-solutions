/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool IsBalanced(TreeNode root)
    {
        var height = new Dictionary<TreeNode, int>(); // node -> height of its subtree
        int H(TreeNode n) => n == null ? 0 : height[n];
        // Post-order with an explicit stack: a node is finished only after both children.
        var stack = new Stack<(TreeNode node, bool childrenDone)>();
        stack.Push((root, false));
        while (stack.Count > 0)
        {
            var (node, childrenDone) = stack.Pop();
            if (node == null) continue;
            if (childrenDone)
            {
                int left = H(node.left), right = H(node.right);
                if (Math.Abs(left - right) > 1) return false; // stop at the first unbalanced node
                height[node] = 1 + Math.Max(left, right);
            }
            else
            {
                stack.Push((node, true));
                stack.Push((node.left, false));
                stack.Push((node.right, false));
            }
        }
        return true;
    }
}
