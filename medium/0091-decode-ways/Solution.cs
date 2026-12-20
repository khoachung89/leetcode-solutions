public class Solution
{
    public int NumDecodings(string s)
    {
        // prev2 = ways to decode s[0..i-2], prev1 = ways to decode s[0..i-1]
        int prev2 = 1, prev1 = s[0] != '0' ? 1 : 0;
        for (int i = 1; i < s.Length; i++)
        {
            int cur = 0;
            if (s[i] != '0') cur += prev1; // s[i] alone is a letter 1-9
            int two = (s[i - 1] - '0') * 10 + (s[i] - '0');
            if (two >= 10 && two <= 26) cur += prev2; // s[i-1..i] together is a letter 10-26
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}
