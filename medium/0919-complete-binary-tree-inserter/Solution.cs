/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class CBTInserter
{
    // All nodes in level order. In a complete tree the node at index i has its parent at
    // index (i - 1) / 2, exactly like a binary heap stored in an array.
    private readonly List<TreeNode> nodes = new();

    public CBTInserter(TreeNode root)
    {
        if (root != null) nodes.Add(root);
        for (int k = 0; k < nodes.Count; k++) // the list grows while we walk it: a BFS
        {
            if (nodes[k].left != null) nodes.Add(nodes[k].left);
            if (nodes[k].right != null) nodes.Add(nodes[k].right);
        }
    }

    public int Insert(int val)
    {
        var node = new TreeNode(val);
        int i = nodes.Count;
        var parent = nodes[(i - 1) / 2];
        if (i % 2 == 1) parent.left = node;
        else parent.right = node;
        nodes.Add(node);
        return parent.val;
    }

    public TreeNode Get_root() => nodes[0];
}
