/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    private HashSet<int> doomed;
    private List<TreeNode> forest;

    public IList<TreeNode> DelNodes(TreeNode root, int[] to_delete)
    {
        doomed = new HashSet<int>(to_delete);
        forest = new List<TreeNode>();
        Visit(root, true);
        return forest;
    }

    // Returns the node to hang under the parent: null when this node is deleted.
    private TreeNode Visit(TreeNode node, bool parentGone)
    {
        if (node == null) return null;
        bool gone = doomed.Contains(node.val);
        if (parentGone && !gone) forest.Add(node); // its parent vanished (or it is the root)
        node.left = Visit(node.left, gone);
        node.right = Visit(node.right, gone);
        return gone ? null : node;
    }
}
