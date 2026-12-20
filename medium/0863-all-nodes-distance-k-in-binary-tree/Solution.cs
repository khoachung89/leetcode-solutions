/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<int> DistanceK(TreeNode root, TreeNode target, int k)
    {
        // Record every node's parent so the tree can be walked in all three directions.
        var parent = new Dictionary<TreeNode, TreeNode>(ReferenceEqualityComparer.Instance) { [root] = null };
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            foreach (var child in new[] { node.left, node.right })
            {
                if (child == null) continue;
                parent[child] = node;
                stack.Push(child);
            }
        }
        // Breadth-first search from the target, one ring of distance per round.
        var seen = new HashSet<TreeNode>(ReferenceEqualityComparer.Instance) { target };
        var frontier = new List<TreeNode> { target };
        for (int d = 0; d < k && frontier.Count > 0; d++)
        {
            var next = new List<TreeNode>();
            foreach (var node in frontier)
            {
                foreach (var nb in new[] { node.left, node.right, parent[node] })
                {
                    if (nb != null && seen.Add(nb)) next.Add(nb);
                }
            }
            frontier = next;
        }
        return frontier.Select(node => node.val).ToList();
    }
}
