public class Solution
{
    public int LongestStrChain(string[] words)
    {
        // chain[w]: length of the longest chain that ends with word w.
        var chain = new Dictionary<string, int>();
        int best = 0;
        foreach (var w in words.OrderBy(x => x.Length)) // predecessors are one letter shorter
        {
            int length = 1;
            for (int i = 0; i < w.Length; i++)
            {
                string prev = w.Remove(i, 1); // drop one letter
                if (chain.TryGetValue(prev, out int got)) length = Math.Max(length, got + 1);
            }
            chain[w] = length;
            best = Math.Max(best, length);
        }
        return best;
    }
}
