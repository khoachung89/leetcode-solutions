public class Solution
{
    public IList<long> MergeAdjacent(int[] nums)
    {
        var stack = new List<long>(); // no two neighbours in the stack are ever equal
        foreach (int x in nums)
        {
            stack.Add(x);
            // the top pair is the leftmost equal pair of the whole array
            while (stack.Count >= 2 && stack[^1] == stack[^2])
            {
                stack.RemoveAt(stack.Count - 1);
                stack[^1] *= 2;
            }
        }
        return stack;
    }
}
