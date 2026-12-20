public class Solution
{
    public IList<int> SpiralOrder(int[][] matrix)
    {
        var result = new List<int>();
        int top = 0, bottom = matrix.Length - 1;
        int left = 0, right = matrix[0].Length - 1;
        while (top <= bottom && left <= right)
        {
            for (int c = left; c <= right; c++) result.Add(matrix[top][c]); // top row, left to right
            for (int r = top + 1; r <= bottom; r++) result.Add(matrix[r][right]); // right column, downwards
            if (top < bottom && left < right) // a ring that is more than one line thick
            {
                for (int c = right - 1; c >= left; c--) result.Add(matrix[bottom][c]); // bottom row, right to left
                for (int r = bottom - 1; r > top; r--) result.Add(matrix[r][left]); // left column, upwards
            }
            top++;
            bottom--;
            left++;
            right--;
        }
        return result;
    }
}
