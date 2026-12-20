public class Solution
{
    public int CountPalindromicSubsequence(string s)
    {
        var first = new int[26];
        var last = new int[26];
        Array.Fill(first, -1);
        Array.Fill(last, -1);
        for (int i = 0; i < s.Length; i++)
        {
            int c = s[i] - 'a';
            if (first[c] == -1) first[c] = i;
            last[c] = i;
        }
        int total = 0;
        // A palindrome "c x c" exists iff some x occurs strictly between the first and last c.
        for (int c = 0; c < 26; c++)
        {
            if (first[c] == -1 || last[c] - first[c] < 2) continue;
            int mask = 0;
            for (int i = first[c] + 1; i < last[c]; i++) mask |= 1 << (s[i] - 'a');
            total += System.Numerics.BitOperations.PopCount((uint)mask);
        }
        return total;
    }
}
