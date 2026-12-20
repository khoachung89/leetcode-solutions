public class Solution
{
    public int[] MovesToStamp(string stamp, string target)
    {
        // Work backwards: the last stamp leaves a window that equals stamp exactly. Turning its
        // letters into wildcards ('?') may make more windows match, and so on. If every letter
        // can be erased, the erasing order reversed is a valid stamping order.
        int m = stamp.Length, n = target.Length, w = n - m + 1; // w: number of windows
        // todo[i]: letters of window i that still differ from stamp and are not erased yet
        var todo = new int[w];
        for (int i = 0; i < w; i++)
            for (int k = 0; k < m; k++)
                if (target[i + k] != stamp[k]) todo[i]++;
        var erased = new bool[n];
        var queue = new Queue<int>();
        var moves = new List<int>();
        void Take(int i) // window i now matches: stamp it last, erase its letters
        {
            moves.Add(i);
            for (int p = i; p < i + m; p++)
            {
                if (!erased[p])
                {
                    erased[p] = true;
                    queue.Enqueue(p);
                }
            }
        }
        for (int i = 0; i < w; i++) if (todo[i] == 0) Take(i);
        while (queue.Count > 0)
        {
            int p = queue.Dequeue();
            // every window covering p that had a mismatch at p loses that mismatch
            for (int i = Math.Max(0, p - m + 1); i <= Math.Min(w - 1, p); i++)
                if (target[p] != stamp[p - i] && --todo[i] == 0) Take(i);
        }
        if (!erased.All(e => e)) return Array.Empty<int>();
        moves.Reverse();
        return moves.ToArray();
    }
}
