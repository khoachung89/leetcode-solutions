public class Solution
{
    public int MaxOperations(string s)
    {
        int ones = 0, res = 0;
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] == '1') ones++;
            else if (i > 0 && s[i - 1] == '1') res += ones; // a new block of zeros
        }
        return res;
    }
}
