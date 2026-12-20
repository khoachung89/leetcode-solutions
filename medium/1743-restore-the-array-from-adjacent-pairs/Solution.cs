public class Solution
{
    public int[] RestoreArray(int[][] adjacentPairs)
    {
        var graph = new Dictionary<int, List<int>>(); // value -> its neighbours in the array (one or two)
        foreach (var p in adjacentPairs)
        {
            if (!graph.TryGetValue(p[0], out var a)) graph[p[0]] = a = new List<int>();
            if (!graph.TryGetValue(p[1], out var b)) graph[p[1]] = b = new List<int>();
            a.Add(p[1]);
            b.Add(p[0]);
        }
        // an end of the array has only one neighbour
        int start = graph.First(kv => kv.Value.Count == 1).Key;
        var result = new int[adjacentPairs.Length + 1];
        result[0] = start;
        int? prev = null;
        int cur = start;
        for (int i = 1; i < result.Length; i++)
        {
            // step to the neighbour we did not come from
            var nb = graph[cur];
            int next = nb[0] != prev ? nb[0] : nb[1];
            result[i] = next;
            prev = cur;
            cur = next;
        }
        return result;
    }
}
