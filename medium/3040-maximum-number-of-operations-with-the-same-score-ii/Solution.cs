public class Solution
{
    public int MaxOperations(int[] nums)
    {
        int n = nums.Length;
        int Best(int score)
        {
            // prev[l] = most operations on the block of length L - 2 starting at l
            // (only lengths with n's parity are ever reached)
            var prev = new int[n + 1];
            for (int len = n % 2 + 2; len <= n; len += 2)
            {
                var cur = new int[n - len + 1];
                for (int l = 0; l + len <= n; l++)
                {
                    int r = l + len - 1, v = 0;
                    if (nums[l] + nums[l + 1] == score) v = 1 + prev[l + 2];
                    if (nums[r - 1] + nums[r] == score) v = Math.Max(v, 1 + prev[l]);
                    if (nums[l] + nums[r] == score) v = Math.Max(v, 1 + prev[l + 1]);
                    cur[l] = v;
                }
                prev = cur;
            }
            return prev[0];
        }
        return Math.Max(Best(nums[0] + nums[1]), Math.Max(Best(nums[n - 2] + nums[n - 1]), Best(nums[0] + nums[n - 1])));
    }
}
