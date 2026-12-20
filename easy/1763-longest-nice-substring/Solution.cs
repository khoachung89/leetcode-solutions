public class Solution
{
    public string LongestNiceSubstring(string s)
    {
        if (s.Length < 2) return "";
        var present = new HashSet<char>(s);
        for (int i = 0; i < s.Length; i++)
        {
            char ch = s[i];
            char other = char.IsLower(ch) ? char.ToUpper(ch) : char.ToLower(ch);
            if (!present.Contains(other))
            {
                string left = LongestNiceSubstring(s.Substring(0, i));
                string right = LongestNiceSubstring(s.Substring(i + 1));
                return left.Length >= right.Length ? left : right;
            }
        }
        return s;
    }
}
