/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int CountNodes(TreeNode root)
    {
        int count = 0;
        var node = root;
        while (node != null)
        {
            int lh = LeftHeight(node.left);
            int rh = LeftHeight(node.right);
            if (lh == rh)
            {
                // Left subtree is perfect with lh levels: 2^lh - 1 nodes, plus this node.
                count += 1 << lh;
                node = node.right;
            }
            else
            {
                // Right subtree is perfect with rh levels: 2^rh - 1 nodes, plus this node.
                count += 1 << rh;
                node = node.left;
            }
        }
        return count;
    }

    private static int LeftHeight(TreeNode node)
    {
        int h = 0;
        while (node != null)
        {
            h++;
            node = node.left;
        }
        return h;
    }
}
