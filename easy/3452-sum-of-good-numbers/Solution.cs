public class Solution
{
    public int SumOfGoodNumbers(int[] nums, int k)
    {
        int n = nums.Length, total = 0;
        for (int i = 0; i < n; i++)
        {
            int x = nums[i];
            if ((i - k < 0 || x > nums[i - k]) && (i + k >= n || x > nums[i + k])) total += x;
        }
        return total;
    }
}
