using System.Text;

/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public string Tree2str(TreeNode root)
    {
        var sb = new StringBuilder();
        if (root != null) Build(root, sb);
        return sb.ToString();
    }

    private static void Build(TreeNode node, StringBuilder sb)
    {
        sb.Append(node.val);
        if (node.left == null && node.right == null) return;
        // The left pair is kept even when empty, so a lone right child stays on the right.
        sb.Append('(');
        if (node.left != null) Build(node.left, sb);
        sb.Append(')');
        if (node.right != null)
        {
            sb.Append('(');
            Build(node.right, sb);
            sb.Append(')');
        }
    }
}
