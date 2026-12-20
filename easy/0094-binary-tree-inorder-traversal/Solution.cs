/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<int> InorderTraversal(TreeNode root)
    {
        var result = new List<int>();
        var stack = new Stack<TreeNode>();
        var node = root;
        while (node != null || stack.Count > 0)
        {
            while (node != null)
            {
                // go as far left as possible, remembering the path
                stack.Push(node);
                node = node.left;
            }
            node = stack.Pop();
            result.Add(node.val); // left subtree done: visit the node
            node = node.right; // then its right subtree
        }
        return result;
    }
}
