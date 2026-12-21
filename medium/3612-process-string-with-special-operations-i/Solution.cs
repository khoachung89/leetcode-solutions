public class Solution
{
    public string ProcessStr(string s)
    {
        var res = new List<char>();
        foreach (char ch in s)
        {
            if (ch == '*')
            {
                if (res.Count > 0) res.RemoveAt(res.Count - 1);
            }
            else if (ch == '#')
            {
                res.AddRange(res.ToArray()); // duplicate the current result
            }
            else if (ch == '%')
            {
                res.Reverse();
            }
            else
            {
                res.Add(ch);
            }
        }
        return new string(res.ToArray());
    }
}
