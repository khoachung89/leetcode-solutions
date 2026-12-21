using System.Text;

public class Solution
{
    public string StringHash(string s, int k)
    {
        var result = new StringBuilder();
        for (int start = 0; start < s.Length; start += k)
        {
            // sum of letter indexes in this chunk, folded back into a letter
            int total = 0;
            for (int i = start; i < start + k; i++) total += s[i] - 'a';
            result.Append((char)('a' + total % 26));
        }
        return result.ToString();
    }
}
