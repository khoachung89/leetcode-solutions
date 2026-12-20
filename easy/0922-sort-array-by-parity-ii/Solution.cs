public class Solution
{
    public int[] SortArrayByParityII(int[] nums)
    {
        // i walks the even indexes, j the odd ones. An odd value at an even index is always
        // matched by an even value at some odd index, so swapping them fixes both.
        int j = 1;
        for (int i = 0; i < nums.Length; i += 2)
        {
            if (nums[i] % 2 == 1)
            {
                while (nums[j] % 2 == 1) j += 2;
                (nums[i], nums[j]) = (nums[j], nums[i]);
            }
        }
        return nums;
    }
}
