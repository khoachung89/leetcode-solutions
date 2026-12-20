public class Solution
{
    public int[] GetSubarrayBeauty(int[] nums, int k, int x)
    {
        // Values lie in [-50, 50]: count only the negatives in the window,
        // cnt[v + 50] for v in -50..-1.
        var cnt = new int[50];
        var ans = new int[nums.Length - k + 1];
        for (int i = 0; i < nums.Length; i++)
        {
            if (nums[i] < 0) cnt[nums[i] + 50]++;
            if (i >= k && nums[i - k] < 0) cnt[nums[i - k] + 50]--; // drop the element leaving the window
            if (i >= k - 1)
            {
                int seen = 0, beauty = 0;
                for (int b = 0; b < 50; b++) // from -50 upward: the x-th smallest negative
                {
                    seen += cnt[b];
                    if (seen >= x) { beauty = b - 50; break; }
                }
                ans[i - k + 1] = beauty;
            }
        }
        return ans;
    }
}
