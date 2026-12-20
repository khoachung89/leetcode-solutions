public class Solution
{
    public int UniqueLetterString(string s)
    {
        int n = s.Length;
        // For each letter: the two most recent positions where it appeared (-1 = none).
        var prev2 = new int[26];
        var prev1 = new int[26];
        Array.Fill(prev2, -1);
        Array.Fill(prev1, -1);
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            int c = s[i] - 'A';
            if (prev1[c] != -1)
            {
                // The occurrence at prev1[c] is unique in substrings that start after
                // prev2[c] and end before i.
                total += (long)(prev1[c] - prev2[c]) * (i - prev1[c]);
            }
            prev2[c] = prev1[c];
            prev1[c] = i;
        }
        for (int c = 0; c < 26; c++)
        {
            if (prev1[c] != -1) total += (long)(prev1[c] - prev2[c]) * (n - prev1[c]);
        }
        return (int)total;
    }
}
