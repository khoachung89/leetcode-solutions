public class Solution
{
    public long MinCuttingCost(int n, int m, int k)
    {
        // At most one log can be longer than k; cut it into k and the rest.
        if (n > k) return (long)k * (n - k);
        if (m > k) return (long)k * (m - k);
        return 0;
    }
}
