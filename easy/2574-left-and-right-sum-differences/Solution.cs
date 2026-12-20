public class Solution
{
    public int[] LeftRightDifference(int[] nums)
    {
        int right = 0;
        foreach (int x in nums) right += x;
        int left = 0;
        var answer = new int[nums.Length];
        for (int i = 0; i < nums.Length; i++)
        {
            right -= nums[i];
            answer[i] = Math.Abs(left - right);
            left += nums[i];
        }
        return answer;
    }
}
