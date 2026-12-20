/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<int> PostorderTraversal(TreeNode root)
    {
        var result = new List<int>();
        var stack = new Stack<TreeNode>();
        TreeNode node = root, lastVisited = null;
        while (node != null || stack.Count > 0)
        {
            while (node != null)
            {
                // walk down the left spine, remembering the path
                stack.Push(node);
                node = node.left;
            }
            var top = stack.Peek();
            if (top.right != null && top.right != lastVisited)
            {
                node = top.right; // right subtree not done yet: go there first
            }
            else
            {
                result.Add(top.val); // both subtrees done: visit the node
                lastVisited = stack.Pop();
            }
        }
        return result;
    }
}
