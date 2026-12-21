using System.Text;

public class Solution
{
    public string GetSmallestString(string s, int k)
    {
        var sb = new StringBuilder(s.Length);
        foreach (char ch in s)
        {
            int c = ch - 'a';
            int toA = Math.Min(c, 26 - c); // cyclic distance to 'a'
            if (k >= toA)
            {
                sb.Append('a');
                k -= toA;
            }
            else
            {
                sb.Append((char)('a' + c - k));
                k = 0;
            }
        }
        return sb.ToString();
    }
}
