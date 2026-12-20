public class Solution
{
    public long MaxAlternatingSum(int[] nums)
    {
        // even: best sum ending after an added pick; odd: best sum ending after a subtracted pick (or empty)
        long even = 0, odd = 0;
        foreach (int x in nums)
        {
            long e = Math.Max(even, odd + x);
            long o = Math.Max(odd, even - x);
            even = e;
            odd = o;
        }
        return even;
    }
}
