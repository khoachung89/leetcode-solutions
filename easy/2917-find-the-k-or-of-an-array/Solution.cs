public class Solution
{
    public int FindKOr(int[] nums, int k)
    {
        int result = 0;
        for (int bit = 0; bit < 31; bit++)
        {
            // Count how many numbers have this bit set.
            int count = 0;
            foreach (int x in nums) count += (x >> bit) & 1;
            if (count >= k) result |= 1 << bit;
        }
        return result;
    }
}
