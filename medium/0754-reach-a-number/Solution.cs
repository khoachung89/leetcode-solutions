public class Solution
{
    public int ReachNumber(int target)
    {
        long t = Math.Abs((long)target); // the walk is symmetric
        long k = 0, total = 0;
        // Stop at the first k whose sum reaches the target with an even excess.
        while (total < t || (total - t) % 2 != 0)
        {
            k++;
            total += k;
        }
        return (int)k;
    }
}
