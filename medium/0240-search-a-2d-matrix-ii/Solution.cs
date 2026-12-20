public class Solution
{
    public bool SearchMatrix(int[][] matrix, int target)
    {
        // Start at the top-right corner: left is smaller, down is larger.
        if (matrix.Length == 0 || matrix[0].Length == 0) return false;
        int row = 0, col = matrix[0].Length - 1;
        while (row < matrix.Length && col >= 0)
        {
            int v = matrix[row][col];
            if (v == target) return true;
            if (v > target) col--; // whole column below is even larger: discard it
            else row++; // whole row to the left is even smaller: discard it
        }
        return false;
    }
}
