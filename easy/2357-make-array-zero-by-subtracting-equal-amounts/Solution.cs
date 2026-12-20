public class Solution
{
    public int MinimumOperations(int[] nums)
    {
        // Each operation removes exactly one distinct positive value.
        var distinct = new HashSet<int>();
        foreach (int x in nums) if (x > 0) distinct.Add(x);
        return distinct.Count;
    }
}
