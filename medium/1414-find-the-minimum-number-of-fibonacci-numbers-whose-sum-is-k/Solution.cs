public class Solution
{
    public int FindMinFibonacciNumbers(int k)
    {
        var fib = new List<long> { 1, 1 };
        while (fib[^1] + fib[^2] <= k) fib.Add(fib[^1] + fib[^2]);
        int count = 0;
        long rest = k;
        for (int i = fib.Count - 1; rest > 0; i--)
        {
            if (fib[i] <= rest)
            {
                rest -= fib[i];
                count++;
            }
        }
        return count;
    }
}
