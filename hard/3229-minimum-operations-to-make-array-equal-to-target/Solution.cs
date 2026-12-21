public class Solution
{
    public long MinimumOperations(int[] nums, int[] target)
    {
        long res = 0, prev = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            long d = (long)target[i] - nums[i];
            if ((d > 0 && prev > 0) || (d < 0 && prev < 0))
            {
                // same direction as before: the earlier operations extend, pay only the rise
                res += Math.Max(0, Math.Abs(d) - Math.Abs(prev));
            }
            else
            {
                res += Math.Abs(d);
            }
            prev = d;
        }
        return res;
    }
}
