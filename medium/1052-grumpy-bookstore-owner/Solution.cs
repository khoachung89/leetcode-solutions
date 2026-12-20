public class Solution
{
    public int MaxSatisfied(int[] customers, int[] grumpy, int minutes)
    {
        // base: customers already happy (owner not grumpy).
        // Slide a window of length `minutes` and track the extra customers it
        // would win back (grumpy minutes inside the window).
        int baseSum = 0, extra = 0, bestExtra = 0;
        for (int i = 0; i < customers.Length; i++)
        {
            if (grumpy[i] == 1) extra += customers[i];
            else baseSum += customers[i];
            if (i >= minutes && grumpy[i - minutes] == 1) extra -= customers[i - minutes]; // leaves the window
            bestExtra = Math.Max(bestExtra, extra);
        }
        return baseSum + bestExtra;
    }
}
