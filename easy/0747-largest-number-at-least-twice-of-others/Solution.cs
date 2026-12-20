public class Solution
{
    public int DominantIndex(int[] nums)
    {
        int best = -1, second = -1, idx = -1;
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            if (x > best)
            {
                second = best;
                best = x;
                idx = i;
            }
            else if (x > second)
            {
                second = x;
            }
        }
        return best >= 2 * second ? idx : -1;
    }
}
