public class Solution
{
    public int MaxChunksToSorted(int[] arr)
    {
        var stack = new Stack<int>(); // maximum of each chunk so far, non-decreasing from bottom to top
        foreach (int x in arr)
        {
            if (stack.Count == 0 || x >= stack.Peek())
            {
                stack.Push(x); // x can start a chunk of its own
            }
            else
            {
                // x must join every chunk whose maximum is larger than x; merge them.
                int top = stack.Pop();
                while (stack.Count > 0 && stack.Peek() > x) stack.Pop();
                stack.Push(top);
            }
        }
        return stack.Count;
    }
}
