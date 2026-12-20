public class Solution
{
    public int KthSmallest(int[][] matrix, int k)
    {
        int n = matrix.Length;
        // Values span up to 2 * 10^9, so do the search in long to avoid overflow.
        long lo = matrix[0][0], hi = matrix[n - 1][n - 1];
        // Smallest value v with at least k entries <= v; it is always a matrix entry.
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            if (CountAtMost(matrix, mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return (int)lo;
    }

    // Staircase walk from the bottom-left corner: O(n).
    private static int CountAtMost(int[][] matrix, long v)
    {
        int n = matrix.Length, count = 0, r = n - 1, c = 0;
        while (r >= 0 && c < n)
        {
            if (matrix[r][c] <= v)
            {
                count += r + 1; // the whole column above (and including) r is <= v
                c++;
            }
            else
            {
                r--;
            }
        }
        return count;
    }
}
