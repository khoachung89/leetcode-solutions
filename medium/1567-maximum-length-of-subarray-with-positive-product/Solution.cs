public class Solution
{
    public int GetMaxLen(int[] nums)
    {
        int pos = 0, neg = 0, best = 0; // longest subarray ending here with positive / negative product
        foreach (int x in nums)
        {
            if (x == 0)
            {
                pos = 0;
                neg = 0;
            }
            else if (x > 0)
            {
                pos = pos + 1;
                neg = neg > 0 ? neg + 1 : 0;
            }
            else
            {
                int newPos = neg > 0 ? neg + 1 : 0;
                neg = pos + 1;
                pos = newPos;
            }
            best = Math.Max(best, pos);
        }
        return best;
    }
}
