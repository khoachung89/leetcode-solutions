public class Solution
{
    public int NumberOfBoomerangs(int[][] points)
    {
        int total = 0;
        var count = new Dictionary<int, int>();
        foreach (var a in points)
        {
            // How many points lie at each squared distance from the anchor a.
            // Coordinates are at most 10^4 in absolute value, so the squared distance fits in an int.
            count.Clear();
            foreach (var b in points)
            {
                int dx = a[0] - b[0], dy = a[1] - b[1];
                int d = dx * dx + dy * dy;
                count.TryGetValue(d, out int c);
                count[d] = c + 1;
            }
            // c points at the same distance give c * (c - 1) ordered pairs (j, k).
            foreach (int c in count.Values) total += c * (c - 1);
        }
        return total;
    }
}
