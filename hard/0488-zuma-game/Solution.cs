using System.Text;

public class Solution
{
    public int FindMinStep(string board, string hand)
    {
        var chars = hand.ToCharArray();
        Array.Sort(chars);
        string sortedHand = new string(chars);
        var seen = new HashSet<string> { board + "#" + sortedHand };
        var queue = new Queue<(string Board, string Hand, int Steps)>();
        queue.Enqueue((board, sortedHand, 0));
        while (queue.Count > 0)
        {
            var (cur, h, steps) = queue.Dequeue();
            for (int i = 0; i <= cur.Length; i++)
            {
                for (int j = 0; j < h.Length; j++)
                {
                    char ball = h[j];
                    if (j > 0 && h[j - 1] == ball) continue; // same colour already tried at this spot
                    if (i > 0 && cur[i - 1] == ball) continue; // same as inserting before that ball
                    bool useful = i < cur.Length && cur[i] == ball; // grows a run
                    if (i > 0 && i < cur.Length && cur[i - 1] == cur[i] && cur[i] != ball) useful = true; // splits a pair
                    if (!useful) continue;
                    string nb = Clean(cur.Substring(0, i) + ball + cur.Substring(i));
                    string rest = h.Remove(j, 1);
                    if (nb.Length == 0) return steps + 1;
                    if (seen.Add(nb + "#" + rest)) queue.Enqueue((nb, rest, steps + 1));
                }
            }
        }
        return -1;
    }

    // Remove runs of three or more, including chain reactions.
    private static string Clean(string s)
    {
        var stack = new List<(char C, int K)>();
        foreach (char c in s)
        {
            while (stack.Count > 0 && stack[^1].C != c && stack[^1].K >= 3) stack.RemoveAt(stack.Count - 1);
            if (stack.Count > 0 && stack[^1].C == c) stack[^1] = (c, stack[^1].K + 1);
            else stack.Add((c, 1));
        }
        if (stack.Count > 0 && stack[^1].K >= 3) stack.RemoveAt(stack.Count - 1);
        var sb = new StringBuilder();
        foreach (var (c, k) in stack) sb.Append(c, k);
        return sb.ToString();
    }
}
