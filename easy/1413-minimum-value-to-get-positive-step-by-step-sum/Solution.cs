public class Solution
{
    public int MinStartValue(int[] nums)
    {
        int running = 0;
        int lowest = 0; // smallest prefix sum seen, counting the empty prefix
        foreach (int x in nums)
        {
            running += x;
            lowest = Math.Min(lowest, running);
        }
        return 1 - lowest;
    }
}
