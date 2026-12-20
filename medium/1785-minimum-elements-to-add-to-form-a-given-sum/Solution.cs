public class Solution
{
    public int MinElements(int[] nums, int limit, int goal)
    {
        long sum = 0;
        foreach (int x in nums) sum += x; // can exceed the int range
        long diff = Math.Abs((long)goal - sum);
        // Each new element can cover at most `limit` of the gap.
        return (int)((diff + limit - 1) / limit);
    }
}
