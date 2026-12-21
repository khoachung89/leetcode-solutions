using System.Text;

public class Solution
{
    public string SmallestPalindrome(string s)
    {
        int n = s.Length;
        var cnt = new int[26];
        for (int i = 0; i < n / 2; i++) cnt[s[i] - 'a']++; // half of every letter
        var sb = new StringBuilder();
        for (int c = 0; c < 26; c++) sb.Append((char)('a' + c), cnt[c]);
        string half = sb.ToString();
        char[] rev = half.ToCharArray();
        Array.Reverse(rev);
        string mid = n % 2 == 1 ? s[n / 2].ToString() : "";
        return half + mid + new string(rev);
    }
}
