public class Solution
{
    public int BeautifulSplits(int[] nums)
    {
        int n = nums.Length;
        // z[i] = longest common prefix of nums and nums[i:]
        var z = new int[n];
        int left = 0, right = 0;
        for (int i = 1; i < n; i++)
        {
            if (i < right) z[i] = Math.Min(right - i, z[i - left]);
            while (i + z[i] < n && nums[z[i]] == nums[i + z[i]]) z[i]++;
            if (i + z[i] > right)
            {
                left = i;
                right = i + z[i];
            }
        }

        int count = 0;
        var nxt = new int[n + 1]; // nxt[j] = lcp(i + 1, j)
        var cur = new int[n + 1]; // cur[j] = lcp(i, j) for j > i
        for (int i = n - 1; i >= 1; i--)
        {
            Array.Clear(cur);
            int vi = nums[i];
            for (int j = n - 1; j > i; j--)
            {
                if (nums[j] == vi) cur[j] = nxt[j + 1] + 1;
            }
            bool firstOk = z[i] >= i; // nums1 = nums[0:i] is a prefix of nums[i:]
            for (int j = i + 1; j < n; j++)
            {
                int len = j - i; // length of nums2 = nums[i:j]
                if ((firstOk && len >= i) || (len <= n - j && cur[j] >= len)) count++;
            }
            (nxt, cur) = (cur, nxt);
        }
        return count;
    }
}
