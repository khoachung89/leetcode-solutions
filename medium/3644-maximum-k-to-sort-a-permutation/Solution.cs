public class Solution
{
    public int SortPermutation(int[] nums)
    {
        int k = -1; // all bits set
        for (int i = 0; i < nums.Length; i++)
        {
            if (nums[i] != i) k &= nums[i];
        }
        return k == -1 ? 0 : k;
    }
}
