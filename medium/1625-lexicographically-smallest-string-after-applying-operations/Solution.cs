public class Solution
{
    public string FindLexSmallestString(string s, int a, int b)
    {
        int n = s.Length;
        var seen = new HashSet<string> { s };
        var queue = new Queue<string>();
        queue.Enqueue(s);
        string best = s;
        while (queue.Count > 0)
        {
            string cur = queue.Dequeue();
            if (string.CompareOrdinal(cur, best) < 0) best = cur;
            // operation 1: add a to every odd index (digits wrap around 9 -> 0)
            var chars = cur.ToCharArray();
            for (int i = 1; i < n; i += 2) chars[i] = (char)('0' + (chars[i] - '0' + a) % 10);
            string added = new string(chars);
            // operation 2: rotate right by b
            string rotated = cur.Substring(n - b) + cur.Substring(0, n - b);
            foreach (var nxt in new[] { added, rotated })
            {
                if (seen.Add(nxt)) queue.Enqueue(nxt);
            }
        }
        return best;
    }
}
