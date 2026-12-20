public class Solution
{
    public int TriangularSum(int[] nums)
    {
        var row = (int[])nums.Clone();
        // Each round the row shrinks by one; overwrite it in place.
        for (int length = row.Length - 1; length > 0; length--)
        {
            for (int i = 0; i < length; i++) row[i] = (row[i] + row[i + 1]) % 10;
        }
        return row[0];
    }
}
