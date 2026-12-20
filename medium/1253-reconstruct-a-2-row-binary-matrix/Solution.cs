public class Solution
{
    public IList<IList<int>> ReconstructMatrix(int upper, int lower, int[] colsum)
    {
        // A column with sum 2 has no choice: both rows get a 1. Settle those first.
        int twos = colsum.Count(c => c == 2), ones = colsum.Count(c => c == 1);
        int up = upper - twos, lo = lower - twos; // what each row still needs from the 1-columns
        if (up < 0 || lo < 0 || up + lo != ones) return new List<IList<int>>();
        int n = colsum.Length;
        var top = new int[n];
        var bottom = new int[n];
        for (int j = 0; j < n; j++)
        {
            if (colsum[j] == 2) top[j] = bottom[j] = 1;
            else if (colsum[j] == 1)
            {
                // any split of the 1-columns works, as long as the counts are right
                if (up > 0) { top[j] = 1; up--; }
                else bottom[j] = 1;
            }
        }
        return new List<IList<int>> { top, bottom };
    }
}
