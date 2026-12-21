public class Solution
{
    public long CountSubarrays(int[] nums, int k)
    {
        int mx = nums.Max();
        int count = 0, left = 0; // count = occurrences of mx inside nums[left..right]
        long total = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            if (nums[right] == mx) count++;
            // shrink until the window holds fewer than k copies of mx
            while (count >= k)
            {
                if (nums[left] == mx) count--;
                left++;
            }
            // every start in [0, left) gives a valid subarray ending at right
            total += left;
        }
        return total;
    }
}
