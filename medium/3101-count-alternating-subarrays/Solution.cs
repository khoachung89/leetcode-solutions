public class Solution
{
    public long CountAlternatingSubarrays(int[] nums)
    {
        long total = 0;
        long run = 0; // length of the alternating run ending here = subarrays ending here
        for (int i = 0; i < nums.Length; i++)
        {
            run = i > 0 && nums[i] != nums[i - 1] ? run + 1 : 1;
            total += run;
        }
        return total;
    }
}
