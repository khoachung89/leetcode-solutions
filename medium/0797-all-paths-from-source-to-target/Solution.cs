public class Solution
{
    public IList<IList<int>> AllPathsSourceTarget(int[][] graph)
    {
        var paths = new List<IList<int>>();
        var path = new List<int> { 0 };
        Dfs(graph, 0, graph.Length - 1, path, paths);
        return paths;
    }

    private static void Dfs(int[][] graph, int u, int target, List<int> path, List<IList<int>> paths)
    {
        if (u == target)
        {
            paths.Add(new List<int>(path)); // copy: path keeps changing
            return;
        }
        foreach (int v in graph[u])
        {
            path.Add(v);
            Dfs(graph, v, target, path, paths);
            path.RemoveAt(path.Count - 1); // backtrack
        }
    }
}
