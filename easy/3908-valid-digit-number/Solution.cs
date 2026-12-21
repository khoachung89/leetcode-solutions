public class Solution
{
    public bool ValidDigit(int n, int x)
    {
        string s = n.ToString();
        char d = (char)('0' + x);
        return s.IndexOf(d) >= 0 && s[0] != d;
    }
}
