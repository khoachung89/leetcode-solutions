public class Solution
{
    public IList<int> Intersection(int[][] nums)
    {
        var count = new int[1001]; // values are in 1..1000
        foreach (var arr in nums)
            foreach (int x in arr) count[x]++;
        var result = new List<int>();
        for (int v = 0; v <= 1000; v++)
            if (count[v] == nums.Length) result.Add(v);
        return result;
    }
}
