public class Solution
{
    public IList<int> FindValidElements(int[] nums)
    {
        int n = nums.Length;
        // rightMax[i]: largest value strictly to the right of i (0 when none; values are >= 1)
        var rightMax = new int[n];
        for (int i = n - 2; i >= 0; i--) rightMax[i] = Math.Max(rightMax[i + 1], nums[i + 1]);
        var result = new List<int>();
        int leftMax = 0; // largest value strictly to the left
        for (int i = 0; i < n; i++)
        {
            int v = nums[i];
            if (i == 0 || i == n - 1 || v > leftMax || v > rightMax[i]) result.Add(v);
            leftMax = Math.Max(leftMax, v);
        }
        return result;
    }
}
