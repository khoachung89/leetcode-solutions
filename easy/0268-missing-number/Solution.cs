public class Solution
{
    public int MissingNumber(int[] nums)
    {
        // XOR every index 0..n and every value: all present numbers cancel out.
        int missing = nums.Length;
        for (int i = 0; i < nums.Length; i++) missing ^= i ^ nums[i];
        return missing;
    }
}
