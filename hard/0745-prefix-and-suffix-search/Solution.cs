public class WordFilter
{
    private readonly Dictionary<string, int> index = new Dictionary<string, int>();

    public WordFilter(string[] words)
    {
        // Every (prefix, suffix) pair of every word maps to the largest index.
        for (int i = 0; i < words.Length; i++)
        {
            string w = words[i];
            for (int p = 0; p <= w.Length; p++)
            {
                string pre = w.Substring(0, p);
                for (int s = 0; s <= w.Length; s++) index[pre + "#" + w.Substring(s)] = i;
            }
        }
    }

    public int F(string pref, string suff)
    {
        return index.TryGetValue(pref + "#" + suff, out int i) ? i : -1;
    }
}
