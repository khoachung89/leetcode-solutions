using System.Text;

public class Solution
{
    public string LargestPalindromic(string num)
    {
        var cnt = new int[10];
        foreach (char c in num) cnt[c - '0']++;
        // Left half: as many pairs as possible, biggest digits first.
        var sb = new StringBuilder();
        for (int d = 9; d >= 0; d--) sb.Append((char)('0' + d), cnt[d] / 2);
        string half = sb.ToString();
        if (half.Length > 0 && half[0] == '0') half = ""; // only zero pairs: leading zeros
        // Middle: the biggest digit with a copy left over.
        string mid = "";
        for (int d = 9; d >= 0; d--)
        {
            if (cnt[d] % 2 == 1)
            {
                mid = ((char)('0' + d)).ToString();
                break;
            }
        }
        var rev = half.ToCharArray();
        Array.Reverse(rev);
        string result = half + mid + new string(rev);
        return result.Length > 0 ? result : "0";
    }
}
