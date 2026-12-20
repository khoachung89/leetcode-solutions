public class Solution
{
    public int[][] GenerateMatrix(int n)
    {
        var matrix = new int[n][];
        for (int i = 0; i < n; i++) matrix[i] = new int[n];
        int top = 0, bottom = n - 1, left = 0, right = n - 1;
        int value = 1;
        while (top <= bottom)
        {
            for (int c = left; c <= right; c++) matrix[top][c] = value++; // top row, left to right
            for (int r = top + 1; r <= bottom; r++) matrix[r][right] = value++; // right column, downwards
            if (top < bottom) // the centre of an odd n is a single cell
            {
                for (int c = right - 1; c >= left; c--) matrix[bottom][c] = value++; // bottom row, right to left
                for (int r = bottom - 1; r > top; r--) matrix[r][left] = value++; // left column, upwards
            }
            top++;
            bottom--;
            left++;
            right--;
        }
        return matrix;
    }
}
