public class Solution
{
    public int RemoveDuplicates(int[] nums)
    {
        int k = 0; // nums[0..k) is the kept prefix, each value at most twice
        for (int i = 0; i < nums.Length; i++)
        {
            // keep nums[i] unless the two values before the write position both equal it
            if (k < 2 || nums[i] != nums[k - 2]) nums[k++] = nums[i];
        }
        return k;
    }
}
