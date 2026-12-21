public class Solution
{
    public int MinDeletions(int[] nums)
    {
        // x XOR y != 0 exactly when x != y: keep one element of each run of equal neighbours
        int deletions = 0;
        for (int i = 1; i < nums.Length; i++) if (nums[i] == nums[i - 1]) deletions++;
        return deletions;
    }
}
