public class Solution
{
    public int MinChanges(int[] nums, int k)
    {
        int n = nums.Length;
        var diff = new int[k + 2]; // diff[x] changes the cost of target difference x onwards
        for (int i = 0; i < n / 2; i++)
        {
            int a = Math.Min(nums[i], nums[n - 1 - i]);
            int b = Math.Max(nums[i], nums[n - 1 - i]);
            int d = b - a;
            int reach = Math.Max(b, k - a); // largest difference one change can create
            diff[0] += 1;
            diff[reach + 1] += 1;
            diff[d] -= 1;
            diff[d + 1] += 1;
        }
        int best = n, cur = 0;
        for (int x = 0; x <= k; x++)
        {
            cur += diff[x];
            best = Math.Min(best, cur);
        }
        return best;
    }
}
