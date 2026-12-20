public class Solution
{
    public int KSimilarity(string s1, string s2)
    {
        if (s1 == s2) return 0;
        int n = s1.Length;
        var seen = new HashSet<string> { s1 };
        var queue = new Queue<string>();
        queue.Enqueue(s1);
        int swaps = 0;
        while (queue.Count > 0)
        {
            swaps++;
            for (int k = queue.Count; k > 0; k--)
            {
                string cur = queue.Dequeue();
                int i = 0;
                while (cur[i] == s2[i]) i++; // first position still wrong
                var chars = cur.ToCharArray();
                for (int j = i + 1; j < n; j++)
                {
                    // only swaps that put the right letter at i, taken from a position that is itself wrong
                    if (cur[j] == s2[i] && cur[j] != s2[j])
                    {
                        (chars[i], chars[j]) = (chars[j], chars[i]);
                        string next = new string(chars);
                        (chars[i], chars[j]) = (chars[j], chars[i]);
                        if (next == s2) return swaps;
                        if (seen.Add(next)) queue.Enqueue(next);
                    }
                }
            }
        }
        return swaps; // unreachable: s1 and s2 are anagrams
    }
}
