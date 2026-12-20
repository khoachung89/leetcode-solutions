public class Solution
{
    public int OpenLock(string[] deadends, string target)
    {
        var seen = new HashSet<string>(deadends);
        if (seen.Contains("0000")) return -1;
        seen.Add("0000");
        var queue = new Queue<string>();
        queue.Enqueue("0000");
        int steps = 0;
        while (queue.Count > 0)
        {
            for (int size = queue.Count; size > 0; size--)
            {
                string cur = queue.Dequeue();
                if (cur == target) return steps;
                char[] chars = cur.ToCharArray();
                for (int i = 0; i < 4; i++)
                {
                    char orig = chars[i];
                    int d = orig - '0';
                    foreach (int nd in new[] { (d + 1) % 10, (d + 9) % 10 })
                    {
                        chars[i] = (char)('0' + nd);
                        string nxt = new string(chars);
                        if (seen.Add(nxt)) queue.Enqueue(nxt);
                    }
                    chars[i] = orig;
                }
            }
            steps++;
        }
        return -1;
    }
}
