public class Solution
{
    public int MaxSubarrayLength(int[] nums, int k)
    {
        var freq = new Dictionary<int, int>();
        int left = 0, best = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            int x = nums[right];
            freq[x] = freq.GetValueOrDefault(x) + 1;
            while (freq[x] > k)
            {
                freq[nums[left]]--;
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
