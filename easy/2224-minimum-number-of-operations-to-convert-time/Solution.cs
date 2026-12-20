public class Solution
{
    public int ConvertTime(string current, string correct)
    {
        static int Minutes(string t) => int.Parse(t.Substring(0, 2)) * 60 + int.Parse(t.Substring(3));
        int diff = Minutes(correct) - Minutes(current);
        int ops = 0;
        foreach (int step in new[] { 60, 15, 5, 1 }) // each step is a multiple of the next one
        {
            ops += diff / step;
            diff %= step;
        }
        return ops;
    }
}
