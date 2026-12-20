public class Solution
{
    public bool SearchMatrix(int[][] matrix, int target)
    {
        int m = matrix.Length, n = matrix[0].Length;
        // Read the matrix row by row as one sorted array of length m * n.
        int lo = 0, hi = m * n - 1;
        while (lo <= hi)
        {
            int mid = lo + (hi - lo) / 2;
            int value = matrix[mid / n][mid % n]; // flat index -> (row, column)
            if (value == target) return true;
            if (value < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return false;
    }
}
