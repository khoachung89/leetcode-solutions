public class Solution
{
    public int MaxSum(int[] nums)
    {
        var positives = new HashSet<int>(nums.Where(x => x > 0));
        if (positives.Count == 0) return nums.Max(); // must keep one element: the largest
        return positives.Sum();
    }
}
