public class Solution
{
    public bool IsArraySpecial(int[] nums)
    {
        for (int i = 0; i + 1 < nums.Length; i++)
        {
            if (nums[i] % 2 == nums[i + 1] % 2) return false;
        }
        return true;
    }
}
