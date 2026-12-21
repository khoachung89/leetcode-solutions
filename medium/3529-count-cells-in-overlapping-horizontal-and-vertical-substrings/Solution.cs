using System.Text;

public class Solution
{
    public int CountCells(char[][] grid, string pattern)
    {
        int m = grid.Length, n = grid[0].Length, p = pattern.Length;

        // KMP failure function of the pattern
        var fail = new int[p];
        for (int i = 1, k = 0; i < p; i++)
        {
            while (k > 0 && pattern[i] != pattern[k]) k = fail[k - 1];
            if (pattern[i] == pattern[k]) k++;
            fail[i] = k;
        }

        // mark every position that lies inside some occurrence of the pattern
        bool[] Covered(string text)
        {
            var diff = new int[text.Length + 1];
            int k = 0;
            for (int i = 0; i < text.Length; i++)
            {
                while (k > 0 && text[i] != pattern[k]) k = fail[k - 1];
                if (text[i] == pattern[k]) k++;
                if (k == p)
                {
                    diff[i - p + 1]++;
                    diff[i + 1]--;
                    k = fail[k - 1];
                }
            }
            var output = new bool[text.Length];
            int run = 0;
            for (int i = 0; i < text.Length; i++)
            {
                run += diff[i];
                output[i] = run > 0;
            }
            return output;
        }

        var rowMajor = new StringBuilder(m * n);
        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) rowMajor.Append(grid[r][c]);
        var colMajor = new StringBuilder(m * n);
        for (int c = 0; c < n; c++) for (int r = 0; r < m; r++) colMajor.Append(grid[r][c]);
        var horizontal = Covered(rowMajor.ToString());
        var vertical = Covered(colMajor.ToString());

        int count = 0;
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++)
                if (horizontal[r * n + c] && vertical[c * m + r]) count++;
        return count;
    }
}
