public class Solution
{
    public int MaxJump(int[] stones)
    {
        int best = stones[1] - stones[0];
        for (int i = 2; i < stones.Length; i++)
        {
            best = Math.Max(best, stones[i] - stones[i - 2]);
        }
        return best;
    }
}
