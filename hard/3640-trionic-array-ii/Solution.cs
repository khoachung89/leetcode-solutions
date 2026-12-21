public class Solution
{
    public long MaxSumTrionic(int[] nums)
    {
        const long NEG = long.MinValue / 4;
        // inc1: best sum of a subarray ending here that is a rising run of >= 2 elements
        // dec: ... rising run then a falling run (each >= 1 step)
        // inc2: ... rising, falling, rising again: a full trionic subarray
        long inc1 = NEG, dec = NEG, inc2 = NEG;
        long best = NEG;
        for (int i = 1; i < nums.Length; i++)
        {
            long prev = nums[i - 1], x = nums[i];
            if (prev < x)
            {
                inc2 = Math.Max(inc2, dec) == NEG ? NEG : Math.Max(inc2, dec) + x;
                inc1 = Math.Max(inc1, prev) + x;
                dec = NEG;
            }
            else if (prev > x)
            {
                dec = Math.Max(dec, inc1) == NEG ? NEG : Math.Max(dec, inc1) + x;
                inc1 = NEG;
                inc2 = NEG;
            }
            else
            {
                inc1 = dec = inc2 = NEG;
            }
            best = Math.Max(best, inc2);
        }
        return best;
    }
}
