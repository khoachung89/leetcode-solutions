public class Solution
{
    public IList<IList<int>> AggregateTimeSeries(int[][] series1, int[][] series2)
    {
        // Merge the two sorted timestamp lists. Pointer i (j) always sits on the first entry of
        // series1 (series2) whose timestamp is >= the current one, which is exactly the entry whose
        // value a missing timestamp borrows; past the end the value is 0.
        var res = new List<IList<int>>();
        int n1 = series1.Length, n2 = series2.Length, i = 0, j = 0;
        while (i < n1 || j < n2)
        {
            int t;
            if (j >= n2 || (i < n1 && series1[i][0] < series2[j][0])) t = series1[i][0];
            else t = series2[j][0];
            int v1 = i < n1 ? series1[i][1] : 0;
            int v2 = j < n2 ? series2[j][1] : 0;
            res.Add(new List<int> { t, v1 + v2 }); // at most 2 * 10^9, fits in int
            if (i < n1 && series1[i][0] == t) i++;
            if (j < n2 && series2[j][0] == t) j++;
        }
        return res;
    }
}
