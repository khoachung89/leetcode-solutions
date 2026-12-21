public class Solution
{
    public int MinRotations(string s)
    {
        int cur = 0, total = 0;
        foreach (char ch in s)
        {
            int d = ch - '0';
            int diff = Math.Abs(d - cur);
            total += Math.Min(diff, 10 - diff);
            cur = d;
        }
        return total;
    }
}
