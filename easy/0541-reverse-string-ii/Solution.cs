public class Solution
{
    public string ReverseStr(string s, int k)
    {
        char[] chars = s.ToCharArray();
        // Every block of 2k starts with k characters to reverse (fewer at the end).
        for (int start = 0; start < chars.Length; start += 2 * k)
        {
            int i = start, j = Math.Min(start + k, chars.Length) - 1;
            while (i < j)
            {
                (chars[i], chars[j]) = (chars[j], chars[i]);
                i++;
                j--;
            }
        }
        return new string(chars);
    }
}
