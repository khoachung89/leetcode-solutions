public class Solution
{
    public int MaximumScore(int a, int b, int c)
    {
        var s = new[] { a, b, c };
        Array.Sort(s);
        if (s[2] >= s[0] + s[1]) return s[0] + s[1];
        return (s[0] + s[1] + s[2]) / 2;
    }
}
