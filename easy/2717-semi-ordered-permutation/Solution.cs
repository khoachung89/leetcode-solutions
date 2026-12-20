public class Solution
{
    public int SemiOrderedPermutation(int[] nums)
    {
        int n = nums.Length;
        int i = Array.IndexOf(nums, 1); // 1 moves left i times
        int j = Array.IndexOf(nums, n); // n moves right n - 1 - j times
        int moves = i + (n - 1 - j);
        if (i > j) moves--; // they pass each other with a single shared swap
        return moves;
    }
}
