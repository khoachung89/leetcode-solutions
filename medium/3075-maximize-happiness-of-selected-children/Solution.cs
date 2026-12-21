public class Solution
{
    public long MaximumHappinessSum(int[] happiness, int k)
    {
        int[] h = (int[])happiness.Clone();
        Array.Sort(h);
        Array.Reverse(h);
        long total = 0;
        for (int i = 0; i < k; i++)
        {
            // the i-th pick has waited i turns, so it lost i points (never below 0)
            long gain = (long)h[i] - i;
            if (gain <= 0) break;
            total += gain;
        }
        return total;
    }
}
