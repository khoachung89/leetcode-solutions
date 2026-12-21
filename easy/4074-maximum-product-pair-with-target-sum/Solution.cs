public class Solution
{
    public int[] MaxProductPair(int[] nums, int target)
    {
        var first = new Dictionary<int, int>();
        for (int i = 0; i < nums.Length; i++) first.TryAdd(nums[i], i);
        int? best = null;
        int[] ans = { -1, -1 };
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i], y = target - x;
            if (x > y && first.TryGetValue(y, out int j) && (best == null || x * y > best))
            {
                best = x * y;
                ans = new[] { i, j };
            }
        }
        return ans;
    }
}
