public class Solution
{
    public int LongestSubsequence(string s, int k)
    {
        int length = 0; // characters kept so far = bit position of the next kept one
        long value = 0;
        for (int i = s.Length - 1; i >= 0; i--)
        {
            if (s[i] == '0') length++; // a zero never raises the value
            else if (length < 31 && value + (1L << length) <= k)
            {
                value += 1L << length;
                length++;
            }
        }
        return length;
    }
}
