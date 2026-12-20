public class Solution
{
    public int MctFromLeafValues(int[] arr)
    {
        // Decreasing stack: each leaf is removed by the smaller of its nearest
        // larger-or-equal neighbours, paying leaf * neighbour.
        int cost = 0;
        var stack = new List<int> { int.MaxValue }; // sentinel: a "neighbour" that is never chosen
        foreach (int a in arr)
        {
            while (stack[^1] <= a)
            {
                int mid = stack[^1];
                stack.RemoveAt(stack.Count - 1);
                cost += mid * Math.Min(stack[^1], a);
            }
            stack.Add(a);
        }
        // What is left is decreasing; each one merges with its left neighbour.
        while (stack.Count > 2)
        {
            int top = stack[^1];
            stack.RemoveAt(stack.Count - 1);
            cost += top * stack[^1];
        }
        return cost;
    }
}
