public class Solution
{
    public int MinimumOR(int[][] grid)
    {
        int answer = 0;
        int forbidden = 0; // bits we have managed to keep out of the OR
        for (int bit = 16; bit >= 0; bit--)
        {
            int trial = forbidden | (1 << bit);
            bool ok = grid.All(row => row.Any(v => (v & trial) == 0));
            if (ok) forbidden = trial;
            else answer |= 1 << bit;
        }
        return answer;
    }
}
