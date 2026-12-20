public class Solution
{
    public int Tribonacci(int n)
    {
        if (n == 0) return 0;
        int a = 0, b = 1, c = 1;
        for (int k = 0; k < n - 2; k++)
        {
            int next = a + b + c;
            a = b;
            b = c;
            c = next;
        }
        return c;
    }
}
