public class Solution
{
    // decimal holds integers exactly up to 28 digits; a piece has at most 19.
    private string s = "";

    public bool SplitString(string s)
    {
        this.s = s;
        decimal first = 0;
        for (int j = 0; j < s.Length - 1; j++) // the first piece cannot be the whole string
        {
            first = first * 10 + (s[j] - '0');
            if (RestFits(j + 1, first)) return true;
        }
        return false;
    }

    // Can s[i..] be split into prev - 1, prev - 2, ...?
    private bool RestFits(int i, decimal prev)
    {
        if (i == s.Length) return true;
        decimal want = prev - 1, val = 0;
        for (int j = i; j < s.Length; j++)
        {
            val = val * 10 + (s[j] - '0');
            if (val > want) break; // digits only make it larger
            if (val == want && RestFits(j + 1, val)) return true;
        }
        return false;
    }
}
