public class Solution
{
    public int XorBeauty(int[] nums)
    {
        // Swapping i and j gives the same value, so all triples with i != j cancel in pairs.
        // Left: nums[i] & nums[k]; swapping i and k cancels i != k again. Left: nums[i].
        int result = 0;
        foreach (int x in nums) result ^= x;
        return result;
    }
}
