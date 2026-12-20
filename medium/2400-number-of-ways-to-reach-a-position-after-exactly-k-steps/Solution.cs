public class Solution
{
    public int NumberOfWays(int startPos, int endPos, int k)
    {
        const int MOD = 1_000_000_007;
        int d = Math.Abs(endPos - startPos);
        if (d > k || (k - d) % 2 != 0) return 0;
        int right = (k + d) / 2; // steps taken toward endPos
        // Pascal's triangle row k, built in place: row[j] = C(i, j)
        var row = new int[right + 1];
        row[0] = 1;
        for (int i = 1; i <= k; i++)
            for (int j = Math.Min(i, right); j > 0; j--)
                row[j] = (row[j] + row[j - 1]) % MOD;
        return row[right];
    }
}
