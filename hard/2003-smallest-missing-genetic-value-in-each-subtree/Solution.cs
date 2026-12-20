public class Solution
{
    public int[] SmallestMissingValueSubtree(int[] parents, int[] nums)
    {
        int n = parents.Length;
        var ans = new int[n];
        Array.Fill(ans, 1);
        int node = Array.IndexOf(nums, 1); // only ancestors of this node can miss something above 1
        if (node == -1) return ans;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int v = 1; v < n; v++) children[parents[v]].Add(v);
        var seen = new bool[nums.Max() + 2];
        var visited = new bool[n];
        int missing = 1;
        var stack = new Stack<int>();
        while (node != -1)
        {
            stack.Push(node);
            while (stack.Count > 0)
            {
                int x = stack.Pop();
                if (visited[x]) continue;
                visited[x] = true;
                seen[nums[x]] = true;
                foreach (int c in children[x]) if (!visited[c]) stack.Push(c);
            }
            while (seen[missing]) missing++;
            ans[node] = missing;
            node = parents[node];
        }
        return ans;
    }
}
