public class Solution
{
    public int MinMoves(int[] nums)
    {
        int top = nums.Max();
        int moves = 0;
        foreach (int x in nums) moves += top - x;
        return moves;
    }
}
