public class Solution
{
    public int MinCharacters(string a, string b)
    {
        var ca = new int[26];
        var cb = new int[26];
        foreach (char ch in a) ca[ch - 'a']++;
        foreach (char ch in b) cb[ch - 'a']++;
        int m = a.Length, n = b.Length;
        int most = 0;
        for (int c = 0; c < 26; c++) most = Math.Max(most, ca[c] + cb[c]);
        int best = m + n - most; // condition 3: one letter everywhere
        int pa = 0, pb = 0; // letters of a / b that are <= the split letter
        for (int i = 0; i < 25; i++)
        {
            pa += ca[i];
            pb += cb[i];
            best = Math.Min(best, m - pa + pb); // a strictly below b
            best = Math.Min(best, n - pb + pa); // b strictly below a
        }
        return best;
    }
}
