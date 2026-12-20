public class Solution
{
    public int[] NextLargerNodes(ListNode head)
    {
        var vals = new List<int>();
        for (var node = head; node != null; node = node.next) vals.Add(node.val);
        var ans = new int[vals.Count];
        var stack = new Stack<int>(); // indices still waiting for a larger value; their values decrease
        for (int i = 0; i < vals.Count; i++)
        {
            while (stack.Count > 0 && vals[stack.Peek()] < vals[i]) ans[stack.Pop()] = vals[i];
            stack.Push(i);
        }
        return ans;
    }
}
