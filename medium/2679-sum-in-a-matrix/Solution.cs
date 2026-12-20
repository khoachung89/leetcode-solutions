public class Solution
{
    public int MatrixSum(int[][] nums)
    {
        // Sort every row in descending order: step c removes column c of the sorted rows.
        var rows = new int[nums.Length][];
        int width = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            rows[i] = (int[])nums[i].Clone();
            Array.Sort(rows[i]);
            Array.Reverse(rows[i]);
            width = Math.Max(width, rows[i].Length);
        }
        int total = 0;
        for (int c = 0; c < width; c++)
        {
            int best = 0;
            foreach (var r in rows)
                if (c < r.Length && r[c] > best) best = r[c];
            total += best;
        }
        return total;
    }
}
