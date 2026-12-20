public class Solution
{
    private const int DRAW = 0, MOUSE = 1, CAT = 2;

    public int CatMouseGame(int[][] graph)
    {
        int n = graph.Length;
        // state (m, c, t): t = 0 if the mouse moves next, 1 if the cat does
        var color = new int[n, n, 2];
        var degree = new int[n, n, 2]; // moves not yet known to lose
        for (int m = 0; m < n; m++)
            for (int c = 0; c < n; c++)
            {
                degree[m, c, 0] = graph[m].Length;
                degree[m, c, 1] = graph[c].Length - (graph[c].Contains(0) ? 1 : 0); // cat may not enter the hole
            }
        var queue = new Queue<(int m, int c, int t)>();
        for (int c = 1; c < n; c++)
            for (int t = 0; t < 2; t++)
            {
                color[0, c, t] = MOUSE; // mouse reached the hole
                queue.Enqueue((0, c, t));
                color[c, c, t] = CAT; // cat caught the mouse
                queue.Enqueue((c, c, t));
            }
        while (queue.Count > 0)
        {
            var (m, c, t) = queue.Dequeue();
            int result = color[m, c, t];
            // states one move earlier: the other player moved into (m, c, t)
            var parents = new List<(int m, int c, int t)>();
            if (t == 0)
            {
                foreach (int pc in graph[c]) if (pc != 0) parents.Add((m, pc, 1));
            }
            else
            {
                foreach (int pm in graph[m]) parents.Add((pm, c, 0));
            }
            foreach (var (pm, pc, pt) in parents)
            {
                if (color[pm, pc, pt] != DRAW) continue;
                if ((pt == 0 && result == MOUSE) || (pt == 1 && result == CAT))
                {
                    color[pm, pc, pt] = result; // the mover can pick this winning move
                    queue.Enqueue((pm, pc, pt));
                }
                else if (--degree[pm, pc, pt] == 0) // every move loses
                {
                    color[pm, pc, pt] = result;
                    queue.Enqueue((pm, pc, pt));
                }
            }
        }
        return color[1, 2, 0];
    }
}
