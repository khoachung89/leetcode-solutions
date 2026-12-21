public class Solution
{
    public int MinimumChairs(string s)
    {
        int inside = 0, best = 0;
        foreach (char ch in s)
        {
            inside += ch == 'E' ? 1 : -1;
            best = Math.Max(best, inside);
        }
        return best;
    }
}
