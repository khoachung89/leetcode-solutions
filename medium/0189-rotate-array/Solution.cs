public class Solution
{
    public void Rotate(int[] nums, int k)
    {
        // Rotating right by k = reverse all, then reverse the first k
        // and the remaining n - k separately.
        int n = nums.Length;
        k %= n;
        Reverse(nums, 0, n - 1);
        Reverse(nums, 0, k - 1);
        Reverse(nums, k, n - 1);
    }

    private static void Reverse(int[] nums, int lo, int hi)
    {
        while (lo < hi)
        {
            (nums[lo], nums[hi]) = (nums[hi], nums[lo]);
            lo++;
            hi--;
        }
    }
}
