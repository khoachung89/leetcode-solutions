public class Solution
{
    public int NumberOfWays(string corridor)
    {
        const long MOD = 1_000_000_007;
        int seats = 0;
        long plants = 0; // plants since the last seat
        long ways = 1;
        foreach (char ch in corridor)
        {
            if (ch == 'S')
            {
                seats++;
                // Seat 2k+1 opens a new section: the divider before it can go in
                // any of the (plants + 1) gaps after seat 2k.
                if (seats >= 3 && seats % 2 == 1) ways = ways * (plants + 1) % MOD;
                plants = 0;
            }
            else if (seats > 0 && seats % 2 == 0)
            {
                plants++;
            }
        }
        return seats > 0 && seats % 2 == 0 ? (int)ways : 0;
    }
}
