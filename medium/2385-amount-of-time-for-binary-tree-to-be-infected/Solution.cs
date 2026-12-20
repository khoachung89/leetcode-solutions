/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int AmountOfTime(TreeNode root, int start)
    {
        // Record each node's parent so the tree can be walked like an undirected graph.
        var parent = new Dictionary<TreeNode, TreeNode>();
        TreeNode startNode = root;
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (node.val == start) startNode = node;
            foreach (var child in new[] { node.left, node.right })
            {
                if (child != null)
                {
                    parent[child] = node;
                    stack.Push(child);
                }
            }
        }
        // BFS from the start node; each level is one minute.
        var seen = new HashSet<TreeNode> { startNode };
        var queue = new Queue<TreeNode>();
        queue.Enqueue(startNode);
        int minutes = -1;
        while (queue.Count > 0)
        {
            minutes++;
            for (int k = queue.Count; k > 0; k--)
            {
                var node = queue.Dequeue();
                parent.TryGetValue(node, out var up);
                foreach (var nxt in new[] { node.left, node.right, up })
                {
                    if (nxt != null && seen.Add(nxt)) queue.Enqueue(nxt);
                }
            }
        }
        return minutes;
    }
}
