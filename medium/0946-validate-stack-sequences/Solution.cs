public class Solution
{
    public bool ValidateStackSequences(int[] pushed, int[] popped)
    {
        var stack = new Stack<int>();
        int j = 0; // next value of popped we are waiting for
        foreach (int x in pushed)
        {
            stack.Push(x);
            // Pop greedily while the top is the value that must leave next.
            while (stack.Count > 0 && j < popped.Length && stack.Peek() == popped[j])
            {
                stack.Pop();
                j++;
            }
        }
        return j == popped.Length;
    }
}
