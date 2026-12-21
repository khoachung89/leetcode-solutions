public class Solution
{
    public long CountValidSubstrings(string s)
    {
        int lastA = -1; // latest 'a' so far
        int ab = -1; // largest l such that s[l..r] holds "ab" as a subsequence
        int abc = -1; // largest l such that s[l..r] holds "abc" as a subsequence
        long total = 0;
        for (int r = 0; r < s.Length; r++)
        {
            char ch = s[r];
            if (ch == 'a') lastA = r;
            else if (ch == 'b') ab = lastA;
            else abc = ab;
            total += r - abc; // starts abc+1 .. r avoid the subsequence
        }
        return total;
    }
}
