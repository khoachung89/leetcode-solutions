/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode LowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q)
    {
        // Record each node's parent with an explicit stack until both targets are reached.
        var parent = new Dictionary<TreeNode, TreeNode>(ReferenceEqualityComparer.Instance) { [root] = null };
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (!parent.ContainsKey(p) || !parent.ContainsKey(q))
        {
            var node = stack.Pop();
            foreach (var child in new[] { node.left, node.right })
            {
                if (child == null) continue;
                parent[child] = node;
                stack.Push(child);
            }
        }
        // Every ancestor of p (p included), then climb from q to the first shared one.
        var ancestors = new HashSet<TreeNode>(ReferenceEqualityComparer.Instance);
        for (var a = p; a != null; a = parent[a]) ancestors.Add(a);
        var b = q;
        while (!ancestors.Contains(b)) b = parent[b];
        return b;
    }
}
