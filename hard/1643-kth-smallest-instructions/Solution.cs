using System.Text;

public class Solution
{
    public string KthSmallestPath(int[] destination, int k)
    {
        int v = destination[0], h = destination[1];
        int total = v + h;
        // Pascal's triangle up to total (C(30, 15) fits in an int)
        var C = new long[total + 1, total + 1];
        for (int n = 0; n <= total; n++)
        {
            C[n, 0] = 1;
            for (int r = 1; r <= n; r++) C[n, r] = C[n - 1, r - 1] + C[n - 1, r];
        }
        var sb = new StringBuilder();
        long kk = k;
        while (h > 0 || v > 0)
        {
            if (h == 0)
            {
                sb.Append('V');
                v--;
                continue;
            }
            long withH = C[h - 1 + v, v]; // paths that start with 'H'
            if (kk <= withH)
            {
                sb.Append('H');
                h--;
            }
            else
            {
                kk -= withH;
                sb.Append('V');
                v--;
            }
        }
        return sb.ToString();
    }
}
