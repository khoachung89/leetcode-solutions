/**
 * LeetCode calls this class Node; here it is NaryNode (tools/cs/Structures.cs):
 * public class NaryNode { public int val; public IList<NaryNode> children; }
 */
public class Solution
{
    public int MaxDepth(NaryNode root)
    {
        if (root == null) return 0;
        // BFS: count the levels; each round replaces the level by all its children.
        int depth = 0;
        var level = new List<NaryNode> { root };
        while (level.Count > 0)
        {
            depth++;
            var next = new List<NaryNode>();
            foreach (var node in level)
                if (node.children != null) next.AddRange(node.children);
            level = next;
        }
        return depth;
    }
}
