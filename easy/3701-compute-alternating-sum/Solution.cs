public class Solution
{
    public int AlternatingSum(int[] nums)
    {
        int total = 0;
        for (int i = 0; i < nums.Length; i++) total += i % 2 == 0 ? nums[i] : -nums[i];
        return total;
    }
}
