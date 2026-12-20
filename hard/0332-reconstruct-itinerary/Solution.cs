public class Solution
{
    public IList<string> FindItinerary(IList<IList<string>> tickets)
    {
        var graph = new Dictionary<string, List<string>>();
        foreach (var t in tickets)
        {
            if (!graph.TryGetValue(t[0], out var list)) graph[t[0]] = list = new List<string>();
            list.Add(t[1]);
        }
        // Sort descending so removing from the end yields the smallest destination first.
        foreach (var list in graph.Values) list.Sort((a, b) => string.CompareOrdinal(b, a));

        var route = new List<string>();
        var stack = new Stack<string>();
        stack.Push("JFK");
        while (stack.Count > 0) // Hierholzer's algorithm, iterative
        {
            var top = stack.Peek();
            if (graph.TryGetValue(top, out var outs) && outs.Count > 0)
            {
                stack.Push(outs[^1]);
                outs.RemoveAt(outs.Count - 1);
            }
            else route.Add(stack.Pop()); // dead end: airport is finished
        }
        route.Reverse();
        return route;
    }
}
