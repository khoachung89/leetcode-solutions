public class Solution
{
    public bool CheckSubarraySum(int[] nums, int k)
    {
        // Earliest prefix length for each remainder; the empty prefix has remainder 0.
        var first = new Dictionary<int, int> { [0] = 0 };
        int rem = 0;
        for (int i = 1; i <= nums.Length; i++)
        {
            rem = (int)(((long)rem + nums[i - 1]) % k);
            if (first.TryGetValue(rem, out int j))
            {
                if (i - j >= 2) return true; // subarray of length >= 2
            }
            else
            {
                first[rem] = i;
            }
        }
        return false;
    }
}
