public class Solution
{
    public int[] MaxValue(int[] nums)
    {
        int n = nums.Length;
        var pre = new int[n]; // pre[i]: max of nums[0..i]
        int m = nums[0];
        for (int i = 0; i < n; i++)
        {
            if (nums[i] > m) m = nums[i];
            pre[i] = m;
        }
        var ans = new int[n];
        ans[n - 1] = pre[n - 1];
        int suf = nums[n - 1]; // min of nums[i+1..n-1]
        for (int i = n - 2; i >= 0; i--)
        {
            // the prefix 0..i reaches the suffix iff its max beats the suffix min
            ans[i] = pre[i] > suf ? ans[i + 1] : pre[i];
            if (nums[i] < suf) suf = nums[i];
        }
        return ans;
    }
}
