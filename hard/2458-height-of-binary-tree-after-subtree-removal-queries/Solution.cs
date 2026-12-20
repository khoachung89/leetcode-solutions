/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int[] TreeQueries(TreeNode root, int[] queries)
    {
        // Level-order walk: depth of every node, and an order in which children come after parents.
        var order = new List<TreeNode> { root };
        var depth = new Dictionary<int, int> { [root.val] = 0 };
        for (int i = 0; i < order.Count; i++)
        {
            var node = order[i];
            foreach (var child in new[] { node.left, node.right })
            {
                if (child == null) continue;
                depth[child.val] = depth[node.val] + 1;
                order.Add(child);
            }
        }

        // Heights (in edges) bottom-up, by walking the order backwards.
        var height = new Dictionary<int, int>();
        for (int i = order.Count - 1; i >= 0; i--)
        {
            var node = order[i];
            int h = -1;
            if (node.left != null) h = Math.Max(h, height[node.left.val]);
            if (node.right != null) h = Math.Max(h, height[node.right.val]);
            height[node.val] = h + 1;
        }

        // For every depth: the two largest "depth + height" values and which node gives the largest.
        int levels = depth[order[^1].val] + 1;
        var best1 = new int[levels];
        var best1Node = new int[levels];
        var best2 = new int[levels];
        Array.Fill(best1, -1);
        Array.Fill(best2, -1);
        foreach (var node in order)
        {
            int d = depth[node.val];
            int v = d + height[node.val];
            if (v > best1[d])
            {
                best2[d] = best1[d];
                best1[d] = v;
                best1Node[d] = node.val;
            }
            else if (v > best2[d])
            {
                best2[d] = v;
            }
        }

        var ans = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
        {
            int q = queries[i];
            int d = depth[q];
            int other = best1Node[d] == q ? best2[d] : best1[d];
            ans[i] = Math.Max(other, d - 1); // with no other node on this level, the parent's level is the bottom
        }
        return ans;
    }
}
