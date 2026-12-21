public class Solution
{
    public int MinimumArrayLength(int[] nums)
    {
        int m = nums.Min();
        // some v % m is a new, smaller value that wipes out everything else
        if (nums.Any(v => v % m != 0)) return 1;
        int count = nums.Count(v => v == m);
        return (count + 1) / 2;
    }
}
