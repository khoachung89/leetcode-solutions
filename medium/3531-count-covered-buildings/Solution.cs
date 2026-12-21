public class Solution
{
    public int CountCoveredBuildings(int n, int[][] buildings)
    {
        int inf = n + 1;
        var rowMin = new int[n + 1]; // per x: smallest and largest y
        var rowMax = new int[n + 1];
        var colMin = new int[n + 1]; // per y: smallest and largest x
        var colMax = new int[n + 1];
        Array.Fill(rowMin, inf);
        Array.Fill(colMin, inf);
        foreach (var b in buildings)
        {
            int x = b[0], y = b[1];
            rowMin[x] = Math.Min(rowMin[x], y);
            rowMax[x] = Math.Max(rowMax[x], y);
            colMin[y] = Math.Min(colMin[y], x);
            colMax[y] = Math.Max(colMax[y], x);
        }
        int count = 0;
        foreach (var b in buildings)
        {
            int x = b[0], y = b[1];
            if (rowMin[x] < y && y < rowMax[x] && colMin[y] < x && x < colMax[y]) count++;
        }
        return count;
    }
}
