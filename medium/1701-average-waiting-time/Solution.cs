public class Solution
{
    public double AverageWaitingTime(int[][] customers)
    {
        long clock = 0; // moment the chef becomes free
        long totalWait = 0; // can exceed int range: up to 1e5 customers waiting up to ~1e9 each
        foreach (var c in customers)
        {
            clock = Math.Max(clock, c[0]) + c[1]; // start when both chef and customer are ready
            totalWait += clock - c[0];
        }
        return (double)totalWait / customers.Length;
    }
}
