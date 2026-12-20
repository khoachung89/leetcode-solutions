public class Solution
{
    public int NumSubarrayBoundedMax(int[] nums, int left, int right)
    {
        int lastBig = -1; // last index with a value > right (no subarray may contain it)
        int lastIn = -1; // last index with a value in [left, right]
        long total = 0;
        for (int j = 0; j < nums.Length; j++)
        {
            if (nums[j] > right) lastBig = j;
            if (nums[j] >= left) lastIn = j;
            // subarrays ending at j that start after lastBig and reach back to lastIn
            total += lastIn - lastBig;
        }
        return (int)total;
    }
}
