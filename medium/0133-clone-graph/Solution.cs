/**
 * LeetCode calls this class Node; here it is GraphNode (tools/cs/Structures.cs):
 * public class GraphNode { public int val; public IList<GraphNode> neighbors; }
 */
public class Solution
{
    public GraphNode CloneGraph(GraphNode node)
    {
        if (node == null) return null;
        var clones = new Dictionary<GraphNode, GraphNode> { [node] = new GraphNode(node.val) }; // original -> copy
        var queue = new Queue<GraphNode>();
        queue.Enqueue(node);
        while (queue.Count > 0)
        {
            var cur = queue.Dequeue();
            foreach (var nb in cur.neighbors)
            {
                if (!clones.ContainsKey(nb))
                {
                    clones[nb] = new GraphNode(nb.val);
                    queue.Enqueue(nb);
                }
                clones[cur].neighbors.Add(clones[nb]);
            }
        }
        return clones[node];
    }
}
