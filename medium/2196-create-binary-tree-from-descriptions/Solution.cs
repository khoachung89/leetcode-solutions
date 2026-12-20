/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode CreateBinaryTree(int[][] descriptions)
    {
        var nodes = new Dictionary<int, TreeNode>(); // value -> node, created on first sight
        var children = new HashSet<int>(); // values that appear as someone's child

        TreeNode Get(int v)
        {
            if (!nodes.TryGetValue(v, out var node))
            {
                node = new TreeNode(v);
                nodes[v] = node;
            }
            return node;
        }

        foreach (var d in descriptions)
        {
            TreeNode p = Get(d[0]), c = Get(d[1]);
            if (d[2] == 1) p.left = c;
            else p.right = c;
            children.Add(d[1]);
        }
        // The root is the only parent value that is never a child.
        foreach (var d in descriptions)
            if (!children.Contains(d[0])) return nodes[d[0]];
        return null;
    }
}
