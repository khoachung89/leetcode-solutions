public class Solution
{
    public int NumOfWays(int n)
    {
        const long MOD = 1_000_000_007;
        long aba = 6; // rows whose two ends share a colour
        long abc = 6; // rows with three distinct colours
        for (int i = 1; i < n; i++)
        {
            long nextAba = (3 * aba + 2 * abc) % MOD;
            long nextAbc = (2 * aba + 2 * abc) % MOD;
            aba = nextAba;
            abc = nextAbc;
        }
        return (int)((aba + abc) % MOD);
    }
}
