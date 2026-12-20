/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode AddOneRow(TreeNode root, int val, int depth)
    {
        if (depth == 1) return new TreeNode(val, root, null); // the old tree hangs as the left child
        var level = new List<TreeNode> { root }; // nodes at depth 1
        for (int d = 1; d < depth - 1; d++)
        {
            var next = new List<TreeNode>();
            foreach (var node in level)
            {
                if (node.left != null) next.Add(node.left);
                if (node.right != null) next.Add(node.right);
            }
            level = next;
        }
        foreach (var node in level)
        {
            node.left = new TreeNode(val, node.left, null);
            node.right = new TreeNode(val, null, node.right);
        }
        return root;
    }
}
