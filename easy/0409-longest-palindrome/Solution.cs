public class Solution
{
    public int LongestPalindrome(string s)
    {
        var counts = new int[128];
        foreach (char ch in s) counts[ch]++;
        int length = 0;
        bool hasOdd = false;
        foreach (int count in counts)
        {
            length += count - count % 2;
            if (count % 2 == 1) hasOdd = true;
        }
        return length + (hasOdd ? 1 : 0);
    }
}
