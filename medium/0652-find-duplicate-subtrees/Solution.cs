/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<TreeNode> FindDuplicateSubtrees(TreeNode root)
    {
        // Every distinct subtree shape gets an integer id; key = (leftId, val, rightId).
        var ids = new Dictionary<(int, int, int), int>();
        var count = new Dictionary<int, int>();
        var nodeId = new Dictionary<TreeNode, int>(ReferenceEqualityComparer.Instance);
        int IdOf(TreeNode node) => node == null ? 0 : nodeId[node];
        var result = new List<TreeNode>();
        // Iterative post-order: reverse a root-right-left preorder so children come first.
        var order = new List<TreeNode>();
        var stack = new Stack<TreeNode>();
        if (root != null) stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            order.Add(node);
            if (node.left != null) stack.Push(node.left);
            if (node.right != null) stack.Push(node.right);
        }
        for (int i = order.Count - 1; i >= 0; i--)
        {
            var node = order[i];
            var key = (IdOf(node.left), node.val, IdOf(node.right));
            if (!ids.TryGetValue(key, out int sid))
            {
                sid = ids.Count + 1;
                ids[key] = sid;
            }
            nodeId[node] = sid;
            count[sid] = count.GetValueOrDefault(sid) + 1;
            if (count[sid] == 2) result.Add(node); // report each shape once, on its second sighting
        }
        return result;
    }
}
