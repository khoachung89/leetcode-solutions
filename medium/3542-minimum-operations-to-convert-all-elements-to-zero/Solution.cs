public class Solution
{
    public int MinOperations(int[] nums)
    {
        var stack = new Stack<int>(); // strictly increasing values still "open"
        int ops = 0;
        foreach (int x in nums)
        {
            while (stack.Count > 0 && stack.Peek() > x) stack.Pop();
            if (x > 0 && (stack.Count == 0 || stack.Peek() < x))
            {
                ops++;
                stack.Push(x);
            }
        }
        return ops;
    }
}
