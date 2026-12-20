public class Solution
{
    public bool IsAlienSorted(string[] words, string order)
    {
        var rank = new int[26];
        for (int i = 0; i < order.Length; i++) rank[order[i] - 'a'] = i;
        for (int w = 0; w + 1 < words.Length; w++)
        {
            string a = words[w], b = words[w + 1];
            int len = Math.Min(a.Length, b.Length);
            bool decided = false;
            for (int i = 0; i < len; i++)
            {
                if (a[i] != b[i])
                {
                    // The first differing letter decides the pair.
                    if (rank[a[i] - 'a'] > rank[b[i] - 'a']) return false;
                    decided = true;
                    break;
                }
            }
            // No difference within the shorter word: the shorter one must come first.
            if (!decided && a.Length > b.Length) return false;
        }
        return true;
    }
}
