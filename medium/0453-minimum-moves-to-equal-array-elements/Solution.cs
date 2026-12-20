public class Solution
{
    public int MinMoves(int[] nums)
    {
        // Raising n - 1 elements by 1 changes the differences exactly like lowering one element by 1,
        // so the answer is how far every element is above the minimum.
        int low = nums.Min();
        long moves = 0; // a single difference can exceed int range; the final answer fits
        foreach (int x in nums) moves += (long)x - low;
        return (int)moves;
    }
}
