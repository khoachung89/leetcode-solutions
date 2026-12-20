public class Solution
{
    public int EqualSubstring(string s, string t, int maxCost)
    {
        int left = 0, cost = 0, best = 0; // cost of the window s[left..right]
        for (int right = 0; right < s.Length; right++)
        {
            cost += Math.Abs(s[right] - t[right]);
            while (cost > maxCost)
            {
                cost -= Math.Abs(s[left] - t[left]);
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
