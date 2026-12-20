public class Solution
{
    public string MaskPII(string s)
    {
        int at = s.IndexOf('@');
        if (at != -1)
        {
            // Email: lowercase, keep the first and last letters of the name.
            s = s.ToLowerInvariant();
            return s[0] + "*****" + s.Substring(at - 1);
        }
        var digits = new string(s.Where(char.IsDigit).ToArray());
        string local = "***-***-" + digits.Substring(digits.Length - 4);
        int country = digits.Length - 10;
        if (country == 0) return local;
        return "+" + new string('*', country) + "-" + local;
    }
}
