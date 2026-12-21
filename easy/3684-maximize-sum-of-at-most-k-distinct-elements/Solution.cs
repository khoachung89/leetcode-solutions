public class Solution
{
    public int[] MaxKDistinct(int[] nums, int k)
    {
        // all values are positive, so taking more distinct values never hurts
        return nums.Distinct().OrderByDescending(x => x).Take(k).ToArray();
    }
}
