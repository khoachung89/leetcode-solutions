public class Solution
{
    public int MaxSubarrays(int[] nums)
    {
        int pieces = 0;
        int cur = -1; // all bits set: neutral for AND
        foreach (int x in nums)
        {
            cur &= x;
            if (cur == 0)
            {
                pieces++;
                cur = -1;
            }
        }
        return Math.Max(pieces, 1);
    }
}
