public class Solution
{
    public long MinCost(string s, int[] cost)
    {
        var perChar = new long[128]; // character -> total cost of its occurrences
        long total = 0;
        for (int i = 0; i < s.Length; i++)
        {
            perChar[s[i]] += cost[i];
            total += cost[i];
        }
        // keep every copy of the character whose copies are most expensive to delete
        return total - perChar.Max();
    }
}
