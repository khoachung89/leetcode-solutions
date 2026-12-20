public class Solution
{
    public long MinimalKSum(int[] nums, int k)
    {
        // Start from 1..k. Each taken value inside the current window [1, top]
        // must be swapped out for the next free number, top + 1.
        long total = (long)k * (k + 1) / 2;
        long top = k;
        foreach (int x in nums.Distinct().OrderBy(v => v))
        {
            if (x > top) break;
            total += top + 1 - x;
            top++;
        }
        return total;
    }
}
