public class Solution
{
    public bool ValidateBinaryTreeNodes(int n, int[] leftChild, int[] rightChild)
    {
        // 1) Every node has at most one parent, and exactly one node has none.
        var indegree = new int[n];
        foreach (int child in leftChild.Concat(rightChild))
        {
            if (child != -1 && ++indegree[child] > 1) return false;
        }
        int root = -1;
        for (int v = 0; v < n; v++)
        {
            if (indegree[v] == 0)
            {
                if (root != -1) return false; // two roots
                root = v;
            }
        }
        if (root == -1) return false;
        // 2) Everything must hang off that root (rules out a separate cycle).
        int seen = 1;
        var queue = new Queue<int>();
        queue.Enqueue(root);
        while (queue.Count > 0)
        {
            int v = queue.Dequeue();
            foreach (int child in new[] { leftChild[v], rightChild[v] })
            {
                if (child != -1)
                {
                    seen++;
                    queue.Enqueue(child);
                }
            }
        }
        return seen == n;
    }
}
