public class Solution
{
    public bool CheckIfCanBreak(string s1, string s2)
    {
        // Counting sort over 26 letters, then compare the sorted strings through prefix counts.
        var c1 = new int[26];
        var c2 = new int[26];
        foreach (char ch in s1) c1[ch - 'a']++;
        foreach (char ch in s2) c2[ch - 'a']++;
        // a[i] >= b[i] for every i  <=>  prefix count of a <= prefix count of b at every letter.
        int p1 = 0, p2 = 0;
        bool s1Ge = true, s2Ge = true;
        for (int i = 0; i < 26; i++)
        {
            p1 += c1[i];
            p2 += c2[i];
            if (p1 > p2) s1Ge = false;
            if (p2 > p1) s2Ge = false;
        }
        return s1Ge || s2Ge;
    }
}
