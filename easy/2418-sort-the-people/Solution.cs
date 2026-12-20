public class Solution
{
    public string[] SortPeople(string[] names, int[] heights)
    {
        // Sort indexes by height, tallest first (heights are distinct), then read the names.
        var order = Enumerable.Range(0, names.Length).ToArray();
        Array.Sort(order, (a, b) => heights[b].CompareTo(heights[a]));
        return order.Select(i => names[i]).ToArray();
    }
}
