public class Solution
{
    public int MaximumPossibleSize(int[] nums)
    {
        // keep every element that is at least the maximum before it;
        // each smaller element is merged into the block of the last kept one
        int count = 0, best = 0;
        foreach (int x in nums)
        {
            if (x >= best)
            {
                count++;
                best = x;
            }
        }
        return count;
    }
}
