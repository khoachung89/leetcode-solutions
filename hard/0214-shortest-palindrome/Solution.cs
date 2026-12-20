public class Solution
{
    public string ShortestPalindrome(string s)
    {
        var revChars = s.ToCharArray();
        Array.Reverse(revChars);
        string rev = new string(revChars);
        string combined = s + "#" + rev; // '#' never appears in s, so a match cannot cross it
        // KMP failure function: fail[i] = longest proper prefix of combined[0..i] that is also its suffix
        var fail = new int[combined.Length];
        for (int i = 1; i < combined.Length; i++)
        {
            int k = fail[i - 1];
            while (k > 0 && combined[i] != combined[k]) k = fail[k - 1];
            if (combined[i] == combined[k]) k++;
            fail[i] = k;
        }
        int keep = fail[combined.Length - 1]; // longest palindromic prefix of s
        return rev.Substring(0, s.Length - keep) + s;
    }
}
