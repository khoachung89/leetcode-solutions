/**
 * LeetCode calls this class Node; here it is NaryNode (tools/cs/Structures.cs):
 * public class NaryNode { public int val; public IList<NaryNode> children; }
 */
public class Solution
{
    public IList<IList<int>> LevelOrder(NaryNode root)
    {
        var result = new List<IList<int>>();
        var level = new List<NaryNode>();
        if (root != null) level.Add(root);
        while (level.Count > 0)
        {
            result.Add(level.Select(node => node.val).ToList());
            // The next level is every child of this level, left to right.
            var next = new List<NaryNode>();
            foreach (var node in level)
                if (node.children != null) next.AddRange(node.children);
            level = next;
        }
        return result;
    }
}
