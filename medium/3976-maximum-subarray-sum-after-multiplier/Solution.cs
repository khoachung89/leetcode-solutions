public class Solution
{
    public long MaxSubarraySum(int[] nums, int k)
    {
        // C# integer division truncates: floor for positives, ceiling for negatives
        return Math.Max(BestWith(nums, x => x * k), BestWith(nums, x => x / k));
    }

    // Kadane with three phases: before / inside / after the transformed segment.
    private static long BestWith(int[] nums, Func<long, long> f)
    {
        const long Neg = long.MinValue / 4;
        long before = Neg, inside = Neg, after = Neg, best = Neg;
        foreach (int x in nums)
        {
            long newInside = Math.Max(Math.Max(inside, before), 0) + f(x); // continue, or start here
            long newAfter = Math.Max(after, inside) + x;
            before = Math.Max(before, 0) + x;
            inside = newInside;
            after = newAfter;
            best = Math.Max(best, Math.Max(inside, after));
        }
        return best;
    }
}
