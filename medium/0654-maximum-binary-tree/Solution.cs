/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode ConstructMaximumBinaryTree(int[] nums)
    {
        // Monotonic stack of nodes with decreasing values (the current right spine).
        var stack = new List<TreeNode>();
        foreach (int x in nums)
        {
            var node = new TreeNode(x);
            TreeNode last = null;
            // Smaller nodes on the spine end up in the new node's left subtree.
            while (stack.Count > 0 && stack[^1].val < x)
            {
                last = stack[^1];
                stack.RemoveAt(stack.Count - 1);
            }
            node.left = last;
            if (stack.Count > 0) stack[^1].right = node; // hangs right of the first bigger one
            stack.Add(node);
        }
        return stack.Count > 0 ? stack[0] : null;
    }
}
