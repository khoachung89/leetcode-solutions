public class Solution
{
    public int CountConsistent(int[] nums)
    {
        int n = nums.Length, count = 0;
        for (int l = 0; l < n; l++)
        {
            int a = nums[l], m = nums[l];
            for (int r = l; r < n; r++)
            {
                a &= nums[r];
                m = Math.Min(m, nums[r]);
                if (a == m) count++;
            }
        }
        return count;
    }
}
