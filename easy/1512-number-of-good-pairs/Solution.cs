public class Solution
{
    public int NumIdenticalPairs(int[] nums)
    {
        var seen = new Dictionary<int, int>(); // value -> count so far
        int pairs = 0;
        foreach (int x in nums)
        {
            seen.TryGetValue(x, out int c);
            pairs += c; // x pairs with every earlier equal value
            seen[x] = c + 1;
        }
        return pairs;
    }
}
