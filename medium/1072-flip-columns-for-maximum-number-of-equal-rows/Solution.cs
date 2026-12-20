public class Solution
{
    public int MaxEqualRowsAfterFlips(int[][] matrix)
    {
        // Two rows can be made uniform by the same column flips exactly when
        // they are equal or complements. Normalise each row so that it starts
        // with 0 (flip it if it starts with 1), then count identical patterns.
        var counts = new Dictionary<string, int>();
        int best = 0;
        foreach (var row in matrix)
        {
            int first = row[0];
            var key = new char[row.Length];
            for (int j = 0; j < row.Length; j++) key[j] = row[j] == first ? '0' : '1';
            var k = new string(key);
            counts.TryGetValue(k, out int c);
            counts[k] = ++c;
            best = Math.Max(best, c);
        }
        return best;
    }
}
