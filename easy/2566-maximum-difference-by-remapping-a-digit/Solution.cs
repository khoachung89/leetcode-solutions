public class Solution
{
    public int MinMaxDifference(int num)
    {
        string s = num.ToString();
        // Largest: turn the first digit that is not 9 into 9 (every copy of it).
        string hi = s;
        foreach (char c in s)
        {
            if (c != '9')
            {
                hi = s.Replace(c, '9');
                break;
            }
        }
        // Smallest: turn the leading digit into 0 (every copy of it).
        string lo = s.Replace(s[0], '0');
        return int.Parse(hi) - int.Parse(lo);
    }
}
