public class Solution
{
    public string ReversePrefix(string s, int k)
    {
        char[] chars = s.ToCharArray();
        // swap from both ends of the prefix toward the middle
        for (int i = 0, j = k - 1; i < j; i++, j--)
        {
            (chars[i], chars[j]) = (chars[j], chars[i]);
        }
        return new string(chars);
    }
}
