/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<string> BinaryTreePaths(TreeNode root)
    {
        var result = new List<string>();
        if (root == null) return result;
        // Each entry: a node and the path text from the root down to it.
        var stack = new Stack<(TreeNode node, string path)>();
        stack.Push((root, root.val.ToString()));
        while (stack.Count > 0)
        {
            var (node, path) = stack.Pop();
            if (node.left == null && node.right == null)
            {
                result.Add(path); // reached a leaf: the path is complete
                continue;
            }
            if (node.right != null) stack.Push((node.right, path + "->" + node.right.val));
            if (node.left != null) stack.Push((node.left, path + "->" + node.left.val));
        }
        return result;
    }
}
