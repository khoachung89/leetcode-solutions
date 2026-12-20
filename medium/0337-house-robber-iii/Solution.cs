/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int Rob(TreeNode root)
    {
        // For every node keep (take, skip):
        //   take = best total in its subtree when the node itself is robbed
        //   skip = best total in its subtree when the node is left alone
        // Children must be finished before their parent, so walk nodes in reverse pre-order.
        if (root == null) return 0;
        var order = new List<TreeNode>();
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            order.Add(node);
            if (node.left != null) stack.Push(node.left);
            if (node.right != null) stack.Push(node.right);
        }
        var best = new Dictionary<TreeNode, (int take, int skip)>();
        (int take, int skip) Get(TreeNode n) => n == null ? (0, 0) : best[n];
        for (int i = order.Count - 1; i >= 0; i--)
        {
            var node = order[i];
            var (lt, ls) = Get(node.left);
            var (rt, rs) = Get(node.right);
            int take = node.val + ls + rs; // children must be skipped
            int skip = Math.Max(lt, ls) + Math.Max(rt, rs); // each child free to choose
            best[node] = (take, skip);
        }
        var (t, s) = best[root];
        return Math.Max(t, s);
    }
}
