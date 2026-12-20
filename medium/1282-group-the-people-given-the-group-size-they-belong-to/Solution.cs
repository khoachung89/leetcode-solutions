public class Solution
{
    public IList<IList<int>> GroupThePeople(int[] groupSizes)
    {
        // One open group per size; a group is closed as soon as it reaches its size.
        var res = new List<IList<int>>();
        var open = new Dictionary<int, List<int>>();
        for (int person = 0; person < groupSizes.Length; person++)
        {
            int size = groupSizes[person];
            if (!open.TryGetValue(size, out var g))
            {
                g = new List<int>();
                open[size] = g;
            }
            g.Add(person);
            if (g.Count == size)
            {
                res.Add(g);
                open[size] = new List<int>();
            }
        }
        return res;
    }
}
