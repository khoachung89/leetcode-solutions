public class Solution
{
    public int MaxDiff(int num)
    {
        string s = num.ToString();

        // Largest: turn the first digit that is not 9 into 9 (everywhere it occurs).
        string hi = s;
        foreach (char ch in s)
        {
            if (ch != '9')
            {
                hi = s.Replace(ch, '9');
                break;
            }
        }

        // Smallest: make the leading digit 1 if it is not already; otherwise turn the
        // first later digit that is neither 0 nor 1 into 0 (it cannot be the leading digit).
        string lo = s;
        if (s[0] != '1')
        {
            lo = s.Replace(s[0], '1');
        }
        else
        {
            for (int i = 1; i < s.Length; i++)
            {
                if (s[i] != '0' && s[i] != '1')
                {
                    lo = s.Replace(s[i], '0');
                    break;
                }
            }
        }

        return int.Parse(hi) - int.Parse(lo);
    }
}
