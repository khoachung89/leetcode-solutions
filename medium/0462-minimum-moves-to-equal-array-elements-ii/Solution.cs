public class Solution
{
    public int MinMoves2(int[] nums)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        long median = sorted[sorted.Length / 2];
        long moves = 0;
        foreach (int x in sorted) moves += Math.Abs(x - median);
        return (int)moves;
    }
}
