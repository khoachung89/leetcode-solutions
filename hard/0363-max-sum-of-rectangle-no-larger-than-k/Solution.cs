public class Solution
{
    public int MaxSumSubmatrix(int[][] matrix, int k)
    {
        int rows = matrix.Length, cols = matrix[0].Length;
        // Fix a band over the shorter dimension, collapse it, scan the longer one.
        if (rows > cols)
        {
            var t = new int[cols][];
            for (int c = 0; c < cols; c++)
            {
                t[c] = new int[rows];
                for (int r = 0; r < rows; r++) t[c][r] = matrix[r][c];
            }
            matrix = t;
            (rows, cols) = (cols, rows);
        }
        int best = int.MinValue;
        for (int top = 0; top < rows; top++)
        {
            var sums = new int[cols]; // column sums of rows top..bottom
            for (int bottom = top; bottom < rows; bottom++)
            {
                for (int c = 0; c < cols; c++) sums[c] += matrix[bottom][c];
                var seen = new List<int> { 0 }; // sorted prefix sums met so far
                int prefix = 0;
                foreach (int x in sums)
                {
                    prefix += x;
                    int i = LowerBound(seen, prefix - k);
                    if (i < seen.Count)
                    {
                        best = Math.Max(best, prefix - seen[i]);
                        if (best == k) return k;
                    }
                    seen.Insert(LowerBound(seen, prefix), prefix);
                }
            }
        }
        return best;
    }

    // First index in the sorted list whose value is >= target.
    private static int LowerBound(List<int> arr, int target)
    {
        int lo = 0, hi = arr.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) >> 1;
            if (arr[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
