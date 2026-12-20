public class Solution
{
    public long CountGood(int[] nums, int k)
    {
        int n = nums.Length;
        var cnt = new Dictionary<int, int>();
        long pairs = 0; // equal pairs inside nums[left..right]
        int left = 0;
        long ans = 0;
        for (int right = 0; right < n; right++)
        {
            int x = nums[right];
            cnt.TryGetValue(x, out int c);
            pairs += c; // x pairs with every earlier copy in the window
            cnt[x] = c + 1;
            // while the window is good, every extension to the right is good too
            while (pairs >= k)
            {
                ans += n - right;
                int y = nums[left];
                int cy = cnt[y] - 1;
                cnt[y] = cy;
                pairs -= cy;
                left++;
            }
        }
        return ans;
    }
}
