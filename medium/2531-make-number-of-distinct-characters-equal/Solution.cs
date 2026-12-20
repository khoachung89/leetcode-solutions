public class Solution
{
    public bool IsItPossible(string word1, string word2)
    {
        var c1 = new int[26];
        var c2 = new int[26];
        foreach (char ch in word1) c1[ch - 'a']++;
        foreach (char ch in word2) c2[ch - 'a']++;
        int d1 = c1.Count(v => v > 0);
        int d2 = c2.Count(v => v > 0);
        for (int a = 0; a < 26; a++)
        {
            if (c1[a] == 0) continue;
            for (int b = 0; b < 26; b++)
            {
                if (c2[b] == 0) continue;
                if (a == b)
                {
                    // swapping equal letters changes nothing
                    if (d1 == d2) return true;
                    continue;
                }
                // word1 gives a and gets b; word2 gives b and gets a
                int n1 = d1 - (c1[a] == 1 ? 1 : 0) + (c1[b] == 0 ? 1 : 0);
                int n2 = d2 - (c2[b] == 1 ? 1 : 0) + (c2[a] == 0 ? 1 : 0);
                if (n1 == n2) return true;
            }
        }
        return false;
    }
}
