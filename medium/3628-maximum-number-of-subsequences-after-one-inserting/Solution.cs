public class Solution
{
    public long NumOfSubsequences(string s)
    {
        long totalT = 0;
        foreach (char ch in s) if (ch == 'T') totalT++;
        long l = 0, t = 0, lc = 0, lct = 0, bestC = 0;
        foreach (char ch in s)
        {
            bestC = Math.Max(bestC, l * (totalT - t)); // insert 'C' before this letter
            if (ch == 'L') l++;
            else if (ch == 'C') lc += l;
            else if (ch == 'T') { lct += lc; t++; }
        }
        bestC = Math.Max(bestC, l * (totalT - t));
        // 'CT' subsequences, counted from the right
        long ct = 0, tt = 0;
        for (int i = s.Length - 1; i >= 0; i--)
        {
            if (s[i] == 'T') tt++;
            else if (s[i] == 'C') ct += tt;
        }
        // insert 'L' at the front, 'T' at the end, or the best 'C'
        return lct + Math.Max(ct, Math.Max(lc, bestC));
    }
}
