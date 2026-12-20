public class Solution
{
    public int[] NextGreaterElement(int[] nums1, int[] nums2)
    {
        var next = new Dictionary<int, int>();
        var stack = new Stack<int>(); // values still waiting for a greater one, decreasing from bottom to top
        foreach (int x in nums2)
        {
            while (stack.Count > 0 && stack.Peek() < x) next[stack.Pop()] = x;
            stack.Push(x);
        }
        return nums1.Select(x => next.TryGetValue(x, out int g) ? g : -1).ToArray();
    }
}
