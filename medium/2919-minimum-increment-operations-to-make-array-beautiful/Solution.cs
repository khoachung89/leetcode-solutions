public class Solution
{
    public long MinIncrementOperations(int[] nums, int k)
    {
        // a, b, c = minimum cost so far when the last raised element
        // (to at least k) is at index i-3, i-2, i-1 respectively.
        long a = 0, b = 0, c = 0;
        foreach (int x in nums)
        {
            long cur = Math.Max(0L, (long)k - x) + Math.Min(a, Math.Min(b, c)); // raise nums[i]
            a = b;
            b = c;
            c = cur;
        }
        // The last raised element must be one of the final three.
        return Math.Min(a, Math.Min(b, c));
    }
}
