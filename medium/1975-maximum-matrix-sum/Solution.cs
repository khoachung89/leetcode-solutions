public class Solution
{
    public long MaxMatrixSum(int[][] matrix)
    {
        // signs can be moved anywhere in pairs, so only the parity of negatives matters
        long total = 0; // up to 250 * 250 * 1e5, needs 64 bits
        int negatives = 0;
        int smallest = int.MaxValue;
        foreach (var row in matrix)
        {
            foreach (var x in row)
            {
                if (x < 0) negatives++;
                int a = Math.Abs(x);
                total += a;
                smallest = Math.Min(smallest, a);
            }
        }
        if (negatives % 2 == 1) total -= 2L * smallest; // one value must stay negative
        return total;
    }
}
