public class Solution
{
    public int[] GardenNoAdj(int n, int[][] paths)
    {
        var graph = new List<int>[n];
        for (int i = 0; i < n; i++) graph[i] = new List<int>();
        foreach (var p in paths)
        {
            graph[p[0] - 1].Add(p[1] - 1);
            graph[p[1] - 1].Add(p[0] - 1);
        }
        var answer = new int[n]; // 0 = not planted yet
        for (int g = 0; g < n; g++)
        {
            // at most 3 neighbours, so at least one of the 4 types is always free
            var used = new bool[5];
            foreach (int v in graph[g]) used[answer[v]] = true;
            int t = 1;
            while (used[t]) t++;
            answer[g] = t;
        }
        return answer;
    }
}
