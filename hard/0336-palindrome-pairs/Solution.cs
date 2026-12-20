public class Solution
{
    public IList<IList<int>> PalindromePairs(string[] words)
    {
        var index = new Dictionary<string, int>(); // reversed word -> index
        for (int i = 0; i < words.Length; i++)
        {
            var arr = words[i].ToCharArray();
            Array.Reverse(arr);
            index[new string(arr)] = i;
        }

        var res = new List<IList<int>>();
        for (int i = 0; i < words.Length; i++)
        {
            string w = words[i];
            int len = w.Length;
            for (int cut = 0; cut <= len; cut++)
            {
                // words[j] + w is a palindrome when prefix is one and words[j] == reverse(suffix).
                if (IsPal(w, 0, cut) && index.TryGetValue(w.Substring(cut), out int j) && j != i)
                    res.Add(new List<int> { j, i });
                // w + words[j] is a palindrome when suffix is one and words[j] == reverse(prefix).
                // cut == len is skipped: that pair is found from the other word at cut 0.
                if (cut < len && IsPal(w, cut, len) && index.TryGetValue(w.Substring(0, cut), out int k) && k != i)
                    res.Add(new List<int> { i, k });
            }
        }
        return res;
    }

    // s[lo, hi) is a palindrome
    private static bool IsPal(string s, int lo, int hi)
    {
        for (hi--; lo < hi; lo++, hi--)
            if (s[lo] != s[hi]) return false;
        return true;
    }
}
