public class Solution
{
    public int MonkeyMove(int n)
    {
        const long Mod = 1_000_000_007;
        long result = 1, b = 2;
        long e = n;
        while (e > 0)
        {
            if ((e & 1) == 1) result = result * b % Mod;
            b = b * b % Mod;
            e >>= 1;
        }
        return (int)((result - 2 + Mod) % Mod);
    }
}
