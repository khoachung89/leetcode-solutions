public class Solution
{
    public int[] ArrayRankTransform(int[] arr)
    {
        int[] distinct = arr.Distinct().ToArray();
        Array.Sort(distinct);
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < distinct.Length; i++) rank[distinct[i]] = i + 1;
        var result = new int[arr.Length];
        for (int i = 0; i < arr.Length; i++) result[i] = rank[arr[i]];
        return result;
    }
}
