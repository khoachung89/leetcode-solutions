public class Solution
{
    public IList<IList<int>> MinimumAbsDifference(int[] arr)
    {
        int[] a = (int[])arr.Clone();
        Array.Sort(a);
        int best = int.MaxValue;
        for (int i = 0; i + 1 < a.Length; i++) best = Math.Min(best, a[i + 1] - a[i]);
        var res = new List<IList<int>>();
        for (int i = 0; i + 1 < a.Length; i++)
            if (a[i + 1] - a[i] == best) res.Add(new List<int> { a[i], a[i + 1] });
        return res;
    }
}
