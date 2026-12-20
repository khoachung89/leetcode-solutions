public class Solution
{
    public int RemoveDuplicates(int[] nums)
    {
        int k = 1; // nums[0..k) holds the distinct values found so far
        for (int i = 1; i < nums.Length; i++)
        {
            if (nums[i] != nums[k - 1]) nums[k++] = nums[i];
        }
        return k;
    }
}
