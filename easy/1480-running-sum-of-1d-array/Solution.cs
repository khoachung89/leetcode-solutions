public class Solution
{
    public int[] RunningSum(int[] nums)
    {
        var ans = (int[])nums.Clone();
        for (int i = 1; i < ans.Length; i++)
            ans[i] += ans[i - 1]; // ans[i - 1] already holds the sum of everything before i
        return ans;
    }
}
