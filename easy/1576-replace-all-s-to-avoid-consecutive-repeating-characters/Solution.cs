public class Solution
{
    public string ModifyString(string s)
    {
        var chars = s.ToCharArray();
        int n = chars.Length;
        for (int i = 0; i < n; i++)
        {
            if (chars[i] != '?') continue;
            foreach (char c in "abc") // at most two neighbours, so one of three letters is free
            {
                if ((i > 0 && chars[i - 1] == c) || (i + 1 < n && chars[i + 1] == c)) continue;
                chars[i] = c;
                break;
            }
        }
        return new string(chars);
    }
}
