public class Solution
{
    public int[] DailyTemperatures(int[] temperatures)
    {
        var ans = new int[temperatures.Length];
        var stack = new Stack<int>(); // indices whose temperatures are strictly decreasing
        for (int i = 0; i < temperatures.Length; i++)
        {
            while (stack.Count > 0 && temperatures[stack.Peek()] < temperatures[i])
            {
                int j = stack.Pop();
                ans[j] = i - j;
            }
            stack.Push(i);
        }
        return ans;
    }
}
