public class Solution
{
    public bool CanConvertString(string s, string t, int k)
    {
        if (s.Length != t.Length) return false;
        var used = new long[26]; // positions already using each shift amount
        for (int i = 0; i < s.Length; i++)
        {
            int shift = (t[i] - s[i] + 26) % 26;
            if (shift == 0) continue;
            // The m-th position with this shift needs move number shift + 26 * (m - 1).
            if (shift + 26 * used[shift] > k) return false;
            used[shift]++;
        }
        return true;
    }
}
