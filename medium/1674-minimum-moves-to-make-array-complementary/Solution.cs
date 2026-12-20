public class Solution
{
    public int MinMoves(int[] nums, int limit)
    {
        int n = nums.Length;
        // diff over the target pair sum s in 2..2*limit.
        var diff = new int[2 * limit + 2];
        for (int i = 0; i < n / 2; i++)
        {
            int a = nums[i], b = nums[n - 1 - i];
            int lo = Math.Min(a, b), hi = Math.Max(a, b);
            diff[2] += 2;
            diff[lo + 1] -= 1;
            diff[a + b] -= 1;
            diff[a + b + 1] += 1;
            diff[hi + limit + 1] += 1;
        }
        int best = n, moves = 0;
        for (int s = 2; s <= 2 * limit; s++)
        {
            moves += diff[s];
            best = Math.Min(best, moves);
        }
        return best;
    }
}
