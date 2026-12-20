using System.Text;

public class Solution
{
    public int SlidingPuzzle(int[][] board)
    {
        // The 2x3 board flattened to a 6-char string; index -> indices the blank can swap with.
        int[][] moves = { new[] { 1, 3 }, new[] { 0, 2, 4 }, new[] { 1, 5 }, new[] { 0, 4 }, new[] { 1, 3, 5 }, new[] { 2, 4 } };
        var sb = new StringBuilder();
        foreach (var row in board) foreach (int v in row) sb.Append(v);
        string start = sb.ToString();
        const string target = "123450";
        var dist = new Dictionary<string, int> { [start] = 0 };
        var queue = new Queue<string>();
        queue.Enqueue(start);
        while (queue.Count > 0)
        {
            string state = queue.Dequeue();
            if (state == target) return dist[state];
            int z = state.IndexOf('0');
            foreach (int nb in moves[z])
            {
                char[] chars = state.ToCharArray();
                (chars[z], chars[nb]) = (chars[nb], chars[z]);
                string next = new string(chars);
                if (!dist.ContainsKey(next))
                {
                    dist[next] = dist[state] + 1;
                    queue.Enqueue(next);
                }
            }
        }
        return -1;
    }
}
