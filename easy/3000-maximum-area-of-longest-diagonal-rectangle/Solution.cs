public class Solution
{
    public int AreaOfMaxDiagonal(int[][] dimensions)
    {
        int bestDiag = 0, bestArea = 0;
        foreach (var d in dimensions)
        {
            int l = d[0], w = d[1];
            int diag = l * l + w * w; // compare squared diagonals, no square roots
            int area = l * w;
            if (diag > bestDiag || (diag == bestDiag && area > bestArea))
            {
                bestDiag = diag;
                bestArea = area;
            }
        }
        return bestArea;
    }
}
