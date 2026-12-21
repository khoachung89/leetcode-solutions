public class Solution
{
    public bool ThreeFibonacciSum(int n)
    {
        // slide a window of three consecutive Fibonacci numbers
        long a = 0, b = 1, c = 1;
        while (a + b + c <= n)
        {
            if (a + b + c == n) return true;
            long next = b + c;
            a = b;
            b = c;
            c = next;
        }
        return false;
    }
}
