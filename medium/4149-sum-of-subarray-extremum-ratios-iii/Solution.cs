public class Solution
{
    // floor(min / max) is 1 when all elements are equal and 0 otherwise,
    // so count the subarrays that lie inside runs of equal values.
    public long ExtremumRatioSum(int[] nums)
    {
        long total = 0, run = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            run = i > 0 && nums[i - 1] == nums[i] ? run + 1 : 1;
            total += run; // subarrays of the current run that end at i
        }
        return total;
    }
}
