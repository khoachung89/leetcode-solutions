public class Solution
{
    public string MaxValue(string n, int x)
    {
        char d = (char)('0' + x);
        int i;
        if (n[0] == '-')
        {
            // Negative: make the magnitude as small as possible.
            i = 1;
            while (i < n.Length && n[i] <= d) i++;
        }
        else
        {
            // Positive: make the number as large as possible.
            i = 0;
            while (i < n.Length && n[i] >= d) i++;
        }
        return n.Substring(0, i) + d + n.Substring(i);
    }
}
