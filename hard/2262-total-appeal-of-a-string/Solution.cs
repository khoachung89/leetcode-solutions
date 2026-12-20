public class Solution
{
    public long AppealSum(string s)
    {
        int n = s.Length;
        var last = new int[26]; // latest index of each letter so far
        Array.Fill(last, -1);
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            int c = s[i] - 'a';
            // s[i] is the first copy of its letter in substrings starting in (last[c], i]
            // and ending anywhere in [i, n).
            total += (long)(i - last[c]) * (n - i);
            last[c] = i;
        }
        return total;
    }
}
