public class Solution
{
    public int FirstMatchingIndex(string s)
    {
        int n = s.Length;
        // i and n-1-i form a mirrored pair, so checking the first half is enough
        for (int i = 0; i < (n + 1) / 2; i++)
        {
            if (s[i] == s[n - 1 - i]) return i;
        }
        return -1;
    }
}
