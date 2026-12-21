public class Solution
{
    public int MinimumSubarrayLength(int[] nums, int k)
    {
        const int Bits = 31;
        var cnt = new int[Bits]; // how many window elements have each bit set
        int cur = 0; // OR of the window, kept in sync with cnt
        int best = nums.Length + 1;
        int left = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            int x = nums[right];
            for (int b = 0; b < Bits; b++) if (((x >> b) & 1) == 1) cnt[b]++;
            cur |= x;
            // shrink while the window still reaches k
            while (left <= right && cur >= k)
            {
                best = Math.Min(best, right - left + 1);
                int y = nums[left];
                for (int b = 0; b < Bits; b++)
                {
                    if (((y >> b) & 1) == 1 && --cnt[b] == 0) cur &= ~(1 << b);
                }
                left++;
            }
        }
        return best <= nums.Length ? best : -1;
    }
}
