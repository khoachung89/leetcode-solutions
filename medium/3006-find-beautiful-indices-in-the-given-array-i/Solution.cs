public class Solution
{
    public IList<int> BeautifulIndices(string s, string a, string b, int k)
    {
        List<int> A = Occurrences(s, a), B = Occurrences(s, b);
        var res = new List<int>();
        int p = 0;
        foreach (int i in A)
        {
            // skip b-matches too far to the left of i; they are too far for later i as well
            while (p < B.Count && B[p] < i - k) p++;
            if (p < B.Count && B[p] <= i + k) res.Add(i);
        }
        return res;
    }

    // KMP: start indexes of pat in text, in increasing order
    private static List<int> Occurrences(string text, string pat)
    {
        var fail = new int[pat.Length];
        for (int i = 1, j = 0; i < pat.Length; i++)
        {
            while (j > 0 && pat[i] != pat[j]) j = fail[j - 1];
            if (pat[i] == pat[j]) j++;
            fail[i] = j;
        }
        var res = new List<int>();
        for (int i = 0, j = 0; i < text.Length; i++)
        {
            while (j > 0 && text[i] != pat[j]) j = fail[j - 1];
            if (text[i] == pat[j]) j++;
            if (j == pat.Length)
            {
                res.Add(i - pat.Length + 1);
                j = fail[j - 1];
            }
        }
        return res;
    }
}
