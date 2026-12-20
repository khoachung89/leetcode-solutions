public class Solution
{
    public int MinimumTime(string s)
    {
        int n = s.Length;
        int best = n; // remove everything from the right end
        int left = 0; // cheapest cost to clear every '1' in s[0..i]
        for (int i = 0; i < n; i++)
        {
            // Either remove the prefix from the left, or pay 2 to take this car from the middle.
            left = Math.Min(left + (s[i] == '1' ? 2 : 0), i + 1);
            // Everything after i is removed from the right end.
            best = Math.Min(best, left + n - 1 - i);
        }
        return best;
    }
}
