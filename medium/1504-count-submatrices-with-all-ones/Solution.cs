public class Solution
{
    public int NumSubmat(int[][] mat)
    {
        int cols = mat[0].Length;
        var h = new int[cols]; // run of 1s ending at the current row in each column
        int total = 0;
        foreach (var row in mat)
        {
            for (int j = 0; j < cols; j++) h[j] = row[j] == 1 ? h[j] + 1 : 0;
            var cnt = new int[cols]; // submatrices with bottom-right corner at (row, j)
            var stack = new Stack<int>(); // columns with strictly increasing heights
            for (int j = 0; j < cols; j++)
            {
                while (stack.Count > 0 && h[stack.Peek()] >= h[j]) stack.Pop();
                if (stack.Count > 0)
                {
                    int p = stack.Peek();
                    cnt[j] = cnt[p] + h[j] * (j - p);
                }
                else
                {
                    cnt[j] = h[j] * (j + 1);
                }
                stack.Push(j);
                total += cnt[j];
            }
        }
        return total;
    }
}
