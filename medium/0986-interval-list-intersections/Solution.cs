public class Solution
{
    public int[][] IntervalIntersection(int[][] firstList, int[][] secondList)
    {
        var res = new List<int[]>();
        int i = 0, j = 0;
        while (i < firstList.Length && j < secondList.Length)
        {
            int lo = Math.Max(firstList[i][0], secondList[j][0]);
            int hi = Math.Min(firstList[i][1], secondList[j][1]);
            if (lo <= hi) res.Add(new[] { lo, hi });
            // The interval that ends first cannot meet anything later in the other list.
            if (firstList[i][1] < secondList[j][1]) i++;
            else j++;
        }
        return res.ToArray();
    }
}
