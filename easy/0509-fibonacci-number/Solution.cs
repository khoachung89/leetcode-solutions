public class Solution
{
    public int Fib(int n)
    {
        int a = 0, b = 1; // F(i), F(i + 1)
        for (int i = 0; i < n; i++)
        {
            (a, b) = (b, a + b);
        }
        return a;
    }
}
