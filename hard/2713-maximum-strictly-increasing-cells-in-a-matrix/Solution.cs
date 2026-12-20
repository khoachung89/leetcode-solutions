public class Solution
{
    public int MaxIncreasingCells(int[][] mat)
    {
        int m = mat.Length, n = mat[0].Length;
        var cells = new List<(int v, int r, int c)>();
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++) cells.Add((mat[r][c], r, c));
        cells.Sort((a, b) => a.v.CompareTo(b.v));
        var rowBest = new int[m]; // longest path ending in row r so far
        var colBest = new int[n];
        int answer = 0;
        var lengths = new List<int>();
        for (int i = 0; i < cells.Count;)
        {
            int j = i;
            while (j < cells.Count && cells[j].v == cells[i].v) j++;
            // compute the whole group first: equal values cannot extend each other
            lengths.Clear();
            for (int k = i; k < j; k++) lengths.Add(Math.Max(rowBest[cells[k].r], colBest[cells[k].c]) + 1);
            for (int k = i; k < j; k++)
            {
                var (_, r, c) = cells[k];
                int len = lengths[k - i];
                rowBest[r] = Math.Max(rowBest[r], len);
                colBest[c] = Math.Max(colBest[c], len);
                answer = Math.Max(answer, len);
            }
            i = j;
        }
        return answer;
    }
}
