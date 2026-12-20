public class Solution
{
    public int TotalSteps(int[] nums)
    {
        // stack of (value, step at which this value is removed; 0 = never removed)
        var stack = new Stack<(int Val, int Steps)>();
        int answer = 0;
        foreach (int x in nums)
        {
            int steps = 0;
            while (stack.Count > 0 && stack.Peek().Val <= x)
            {
                steps = Math.Max(steps, stack.Pop().Steps);
            }
            steps = stack.Count > 0 ? steps + 1 : 0;
            answer = Math.Max(answer, steps);
            stack.Push((x, steps));
        }
        return answer;
    }
}
