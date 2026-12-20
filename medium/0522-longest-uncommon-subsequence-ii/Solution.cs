public class Solution
{
    public int FindLUSlength(string[] strs)
    {
        // The answer, if any, is a whole string that fits inside no other string.
        int best = -1;
        for (int i = 0; i < strs.Length; i++)
        {
            string s = strs[i];
            if (s.Length <= best) continue;
            bool unique = true;
            for (int j = 0; j < strs.Length && unique; j++)
            {
                if (i != j && IsSubseq(s, strs[j])) unique = false;
            }
            if (unique) best = s.Length;
        }
        return best;
    }

    private static bool IsSubseq(string small, string big)
    {
        int i = 0;
        foreach (char ch in big) if (i < small.Length && small[i] == ch) i++;
        return i == small.Length;
    }
}
