public class Solution
{
    public IList<IList<int>> MergeSimilarItems(int[][] items1, int[][] items2)
    {
        var weight = new int[1001]; // values are in 1..1000
        foreach (var item in items1) weight[item[0]] += item[1];
        foreach (var item in items2) weight[item[0]] += item[1];
        var result = new List<IList<int>>();
        for (int v = 1; v <= 1000; v++)
            if (weight[v] > 0) result.Add(new List<int> { v, weight[v] });
        return result;
    }
}
