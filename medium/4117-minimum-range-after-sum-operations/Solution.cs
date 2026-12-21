public class Solution
{
    public int MinRange(int a, int b, int c)
    {
        var v = new[] { a, b, c };
        Array.Sort(v);
        return Math.Min(v[2] - v[0], v[1]);
    }
}
