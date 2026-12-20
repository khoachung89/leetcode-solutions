public class Solution
{
    public string MaximumTime(string time)
    {
        var t = time.ToCharArray();
        if (t[0] == '?')
        {
            // a leading 2 only works if the second digit can be 0-3
            t[0] = "?0123".IndexOf(t[1]) >= 0 ? '2' : '1';
        }
        if (t[1] == '?') t[1] = t[0] == '2' ? '3' : '9';
        if (t[3] == '?') t[3] = '5';
        if (t[4] == '?') t[4] = '9';
        return new string(t);
    }
}
