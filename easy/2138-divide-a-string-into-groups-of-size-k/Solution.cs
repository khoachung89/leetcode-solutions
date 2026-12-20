public class Solution
{
    public string[] DivideString(string s, int k, char fill)
    {
        var groups = new string[(s.Length + k - 1) / k];
        for (int g = 0; g < groups.Length; g++)
        {
            int start = g * k;
            string part = s.Substring(start, Math.Min(k, s.Length - start));
            groups[g] = part.PadRight(k, fill);
        }
        return groups;
    }
}
