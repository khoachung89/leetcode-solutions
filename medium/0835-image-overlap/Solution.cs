public class Solution
{
    public int LargestOverlap(int[][] img1, int[][] img2)
    {
        int n = img1.Length;
        var ones1 = new List<(int r, int c)>();
        var ones2 = new List<(int r, int c)>();
        for (int r = 0; r < n; r++)
        {
            for (int c = 0; c < n; c++)
            {
                if (img1[r][c] == 1) ones1.Add((r, c));
                if (img2[r][c] == 1) ones2.Add((r, c));
            }
        }
        // Every pair of ones votes for the shift that would put the first on the second.
        // Shifts lie in [-(n-1), n-1] per axis; encode one as a single integer.
        int width = 2 * n;
        var votes = new int[width * width];
        int best = 0;
        foreach (var (r1, c1) in ones1)
        {
            foreach (var (r2, c2) in ones2)
            {
                int key = (r2 - r1 + n) * width + (c2 - c1 + n);
                votes[key]++;
                if (votes[key] > best) best = votes[key];
            }
        }
        return best;
    }
}
