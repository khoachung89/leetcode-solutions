public class Solution
{
    public string SmallestString(string s)
    {
        char[] chars = s.ToCharArray();
        int n = chars.Length, i = 0;
        while (i < n && chars[i] == 'a') i++;
        if (i == n)
        {
            // Only 'a's: the operation must still be applied, so hurt the last position least.
            chars[n - 1] = 'z';
            return new string(chars);
        }
        while (i < n && chars[i] != 'a')
        {
            chars[i]--;
            i++;
        }
        return new string(chars);
    }
}
