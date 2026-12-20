public class Solution
{
    public int NumTilings(int n)
    {
        const long Mod = 1_000_000_007;
        // f(i) = ways to tile a full 2 x i board; f(i) = 2 f(i-1) + f(i-3)
        if (n <= 2) return new[] { 1, 1, 2 }[n];
        long a = 1, b = 1, c = 2; // f(0), f(1), f(2)
        for (int i = 3; i <= n; i++)
        {
            long d = (2 * c + a) % Mod;
            a = b;
            b = c;
            c = d;
        }
        return (int)c;
    }
}
