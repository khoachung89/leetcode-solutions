public class Solution
{
    public long CountSubarrays(int[] nums, long k)
    {
        int n = nums.Length;
        // deques of indices as arrays with head pointers; values decreasing / increasing
        var maxq = new int[n];
        var minq = new int[n];
        int mh = 0, mt = 0, nh = 0, nt = 0, left = 0;
        long total = 0;
        for (int right = 0; right < n; right++)
        {
            int x = nums[right];
            while (mt > mh && nums[maxq[mt - 1]] <= x) mt--;
            maxq[mt++] = right;
            while (nt > nh && nums[minq[nt - 1]] >= x) nt--;
            minq[nt++] = right;
            // cost only grows when the window widens, so shrink until it fits
            while ((long)(nums[maxq[mh]] - nums[minq[nh]]) * (right - left + 1) > k)
            {
                left++;
                if (maxq[mh] < left) mh++;
                if (minq[nh] < left) nh++;
            }
            total += right - left + 1;
        }
        return total;
    }
}
