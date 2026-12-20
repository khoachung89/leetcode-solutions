public class Solution
{
    public int CountHousePlacements(int n)
    {
        const long MOD = 1_000_000_007;
        // ways for one side: no two houses on neighbouring plots (Fibonacci-like)
        // empty = ways ending with an empty plot, house = ways ending with a house
        long empty = 1, house = 1;
        for (int i = 0; i < n - 1; i++)
            (empty, house) = ((empty + house) % MOD, empty);
        long oneSide = (empty + house) % MOD;
        // the two sides of the street are independent
        return (int)(oneSide * oneSide % MOD);
    }
}
