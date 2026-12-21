public class Solution
{
    public int ShortestMatchingSubstring(string s, string p)
    {
        var parts = p.Split('*');
        string a = parts[0], b = parts[1], c = parts[2];
        List<int> A = Occurrences(s, a), B = Occurrences(s, b), C = Occurrences(s, c);
        int best = -1;
        int ia = -1; // last usable index in A
        int ic = 0;  // first usable index in C
        foreach (int j in B)
        {
            while (ia + 1 < A.Count && A[ia + 1] + a.Length <= j) ia++;
            while (ic < C.Count && C[ic] < j + b.Length) ic++;
            if (ia < 0 || ic == C.Count) continue;
            int len = C[ic] + c.Length - A[ia];
            if (best == -1 || len < best) best = len;
        }
        return best;
    }

    // Start indexes of t in s, found with the KMP prefix function.
    private static List<int> Occurrences(string s, string t)
    {
        var res = new List<int>();
        if (t.Length == 0)
        {
            for (int i = 0; i <= s.Length; i++) res.Add(i);
            return res;
        }
        string text = t + "#" + s;
        var pi = new int[text.Length];
        for (int i = 1; i < text.Length; i++)
        {
            int k = pi[i - 1];
            while (k > 0 && text[i] != text[k]) k = pi[k - 1];
            if (text[i] == text[k]) k++;
            pi[i] = k;
            if (k == t.Length) res.Add(i - 2 * t.Length);
        }
        return res;
    }
}
