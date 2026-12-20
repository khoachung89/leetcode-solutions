public class Solution
{
    public int NumSubmatrixSumTarget(int[][] matrix, int target)
    {
        int rows = matrix.Length, cols = matrix[0].Length;
        int count = 0;
        // Fix the top and bottom rows; squash the band between them into one
        // array of column sums, then count subarrays of it summing to target
        // with prefix sums and a hash map (as in "subarray sum equals k").
        for (int top = 0; top < rows; top++)
        {
            var colSum = new int[cols];
            for (int bottom = top; bottom < rows; bottom++)
            {
                var row = matrix[bottom];
                for (int c = 0; c < cols; c++) colSum[c] += row[c];
                var seen = new Dictionary<int, int> { [0] = 1 }; // prefix sum -> how many times seen
                int prefix = 0;
                foreach (int v in colSum)
                {
                    prefix += v;
                    if (seen.TryGetValue(prefix - target, out int k)) count += k;
                    seen.TryGetValue(prefix, out int p);
                    seen[prefix] = p + 1;
                }
            }
        }
        return count;
    }
}
