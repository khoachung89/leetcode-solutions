public class Solution
{
    public int[] SortedSquares(int[] nums)
    {
        int n = nums.Length;
        var res = new int[n];
        int lo = 0, hi = n - 1;
        // The largest square is at one of the two ends; fill the result from the back.
        for (int pos = n - 1; pos >= 0; pos--)
        {
            if (Math.Abs(nums[lo]) > Math.Abs(nums[hi]))
            {
                res[pos] = nums[lo] * nums[lo];
                lo++;
            }
            else
            {
                res[pos] = nums[hi] * nums[hi];
                hi--;
            }
        }
        return res;
    }
}
