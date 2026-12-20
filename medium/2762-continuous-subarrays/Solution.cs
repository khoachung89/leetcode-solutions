public class Solution
{
    public long ContinuousSubarrays(int[] nums)
    {
        int n = nums.Length;
        // two monotonic deques of indices stored in arrays with a moving head
        var mx = new int[n];
        var mn = new int[n];
        int mxH = 0, mxT = 0, mnH = 0, mnT = 0, left = 0;
        long ans = 0;
        for (int right = 0; right < n; right++)
        {
            int x = nums[right];
            while (mxT > mxH && nums[mx[mxT - 1]] <= x) mxT--;
            mx[mxT++] = right;
            while (mnT > mnH && nums[mn[mnT - 1]] >= x) mnT--;
            mn[mnT++] = right;
            while ((long)nums[mx[mxH]] - nums[mn[mnH]] > 2)
            {
                left++;
                if (mx[mxH] < left) mxH++;
                if (mn[mnH] < left) mnH++;
            }
            ans += right - left + 1;
        }
        return ans;
    }
}
