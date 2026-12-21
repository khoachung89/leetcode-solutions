public class Solution
{
    public int MinimumSumSubarray(IList<int> nums, int l, int r)
    {
        int n = nums.Count;
        int best = -1;
        for (int i = 0; i < n; i++)
        {
            int s = 0;
            for (int j = i; j < Math.Min(n, i + r); j++)
            {
                s += nums[j];
                if (j - i + 1 >= l && s > 0 && (best == -1 || s < best)) best = s;
            }
        }
        return best;
    }
}
