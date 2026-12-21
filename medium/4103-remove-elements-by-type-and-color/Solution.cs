public class Solution
{
    public bool CanRemoveAll(int[] types, int[] colors, int[] groupSize)
    {
        // Stack of runs (type, color, length); a run disappears the moment it reaches its group size.
        var stack = new List<int[]>();
        for (int i = 0; i < types.Length; i++)
        {
            int t = types[i], c = colors[i];
            if (stack.Count > 0 && stack[^1][0] == t && stack[^1][1] == c) stack[^1][2]++;
            else stack.Add(new[] { t, c, 1 });
            if (stack[^1][2] == groupSize[t]) stack.RemoveAt(stack.Count - 1);
        }
        return stack.Count == 0;
    }
}
