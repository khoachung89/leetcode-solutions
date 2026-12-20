public class Solution
{
    public int CountGoodSubstrings(string s)
    {
        int count = 0;
        for (int i = 2; i < s.Length; i++)
        {
            char a = s[i - 2], b = s[i - 1], c = s[i];
            if (a != b && b != c && a != c) count++;
        }
        return count;
    }
}
