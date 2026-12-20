public class Solution
{
    public int ConsecutiveNumbersSum(int n)
    {
        // k consecutive numbers starting at a sum to k*a + k*(k-1)/2.
        // So a = (n - k*(k-1)/2) / k must be a positive integer.
        int count = 0;
        for (long k = 1; k * (k - 1) / 2 < n; k++)
        {
            if ((n - k * (k - 1) / 2) % k == 0) count++;
        }
        return count;
    }
}
