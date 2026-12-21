public class Solution
{
    public int LongestSubsequence(int[] nums)
    {
        int total = 0;
        foreach (int x in nums) total ^= x;
        if (total != 0) return nums.Length; // the whole array already works
        if (nums.All(x => x == 0)) return 0; // every subsequence XORs to 0
        return nums.Length - 1; // drop one non-zero element
    }
}
