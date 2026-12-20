public class Solution
{
    public int MinSwapsCouples(int[] row)
    {
        row = (int[])row.Clone();
        var pos = new int[row.Length]; // pos[person] = seat index
        for (int seat = 0; seat < row.Length; seat++) pos[row[seat]] = seat;
        int swaps = 0;
        for (int i = 0; i < row.Length; i += 2)
        {
            int partner = row[i] ^ 1; // couples are (0, 1), (2, 3), ...
            int j = pos[partner];
            if (j != i + 1)
            {
                int other = row[i + 1];
                row[i + 1] = partner;
                row[j] = other;
                pos[partner] = i + 1;
                pos[other] = j;
                swaps++;
            }
        }
        return swaps;
    }
}
