public class Solution
{
    public int FirstDayBeenInAllRooms(int[] nextVisit)
    {
        const long MOD = 1_000_000_007;
        int n = nextVisit.Length;
        // first[i] = day of the first arrival in room i; see solution.md for the recurrence
        var first = new long[n];
        for (int i = 0; i < n - 1; i++)
            first[i + 1] = ((2 * first[i] - first[nextVisit[i]] + 2) % MOD + MOD) % MOD;
        return (int)first[n - 1];
    }
}
