public class Solution
{
    public int MaxNumberOfFamilies(int n, int[][] reservedSeats)
    {
        // Only seats 2..9 matter; keep them per row as bits 2..9 of a mask.
        var rows = new Dictionary<int, int>();
        foreach (var seat in reservedSeats)
        {
            int r = seat[0], c = seat[1];
            int bit = c >= 2 && c <= 9 ? 1 << c : 0;
            rows[r] = rows.GetValueOrDefault(r) | bit;
        }
        const int Left = 0b1111 << 2;   // seats 2-5
        const int Middle = 0b1111 << 4; // seats 4-7
        const int Right = 0b1111 << 6;  // seats 6-9
        int total = 2 * (n - rows.Count); // untouched rows hold two families
        foreach (int mask in rows.Values)
        {
            if ((mask & Left) == 0 && (mask & Right) == 0) total += 2;
            else if ((mask & Left) == 0 || (mask & Middle) == 0 || (mask & Right) == 0) total += 1;
        }
        return total;
    }
}
