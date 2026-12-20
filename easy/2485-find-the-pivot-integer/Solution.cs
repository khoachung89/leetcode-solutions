public class Solution
{
    public int PivotInteger(int n)
    {
        // 1 + ... + x == x + ... + n  <=>  x * x == n * (n + 1) / 2
        int total = n * (n + 1) / 2;
        int x = (int)Math.Round(Math.Sqrt(total));
        return x * x == total ? x : -1;
    }
}
