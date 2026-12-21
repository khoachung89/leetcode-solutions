public class Solution
{
    public double ExtremumRatioSum(int[] nums)
    {
        int n = nums.Length;
        double total = 0;
        for (int i = 0; i < n; i++)
        {
            int mx = nums[i], mn = nums[i];
            for (int j = i; j < n; j++) // extend the subarray one element at a time
            {
                if (nums[j] > mx) mx = nums[j];
                if (nums[j] < mn) mn = nums[j];
                total += (double)mx / mn;
            }
        }
        return total;
    }
}
