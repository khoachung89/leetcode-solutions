public class Solution
{
    public int MaximumValue(string[] strs)
    {
        int best = 0;
        foreach (var s in strs)
        {
            int value = s.All(char.IsAsciiDigit) ? int.Parse(s) : s.Length;
            best = Math.Max(best, value);
        }
        return best;
    }
}
