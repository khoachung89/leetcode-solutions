public class Solution
{
    public int[] SortArrayByParity(int[] nums)
    {
        // nums[0..i) holds only even values; every even value found later is swapped to index i.
        int i = 0;
        for (int j = 0; j < nums.Length; j++)
        {
            if (nums[j] % 2 == 0)
            {
                (nums[i], nums[j]) = (nums[j], nums[i]);
                i++;
            }
        }
        return nums;
    }
}
