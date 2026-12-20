public class Solution
{
    public int[] ArrayChange(int[] nums, int[][] operations)
    {
        var a = (int[])nums.Clone();
        var where = new Dictionary<int, int>(); // value -> index (values stay distinct)
        for (int i = 0; i < a.Length; i++) where[a[i]] = i;
        foreach (var op in operations)
        {
            int i = where[op[0]];
            where.Remove(op[0]);
            a[i] = op[1];
            where[op[1]] = i;
        }
        return a;
    }
}
