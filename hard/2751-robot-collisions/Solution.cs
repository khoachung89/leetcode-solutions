public class Solution
{
    public IList<int> SurvivedRobotsHealths(int[] positions, int[] healths, string directions)
    {
        var h = (int[])healths.Clone();
        var order = Enumerable.Range(0, positions.Length).OrderBy(i => positions[i]).ToArray();
        var stack = new Stack<int>(); // indices of right-moving robots still alive, left to right
        foreach (int i in order)
        {
            if (directions[i] == 'R')
            {
                stack.Push(i);
                continue;
            }
            while (h[i] > 0 && stack.Count > 0)
            {
                int j = stack.Peek();
                if (h[j] < h[i])
                {
                    stack.Pop();
                    h[j] = 0;
                    h[i]--;
                }
                else if (h[j] > h[i])
                {
                    h[i] = 0;
                    h[j]--;
                }
                else
                {
                    stack.Pop();
                    h[i] = 0;
                    h[j] = 0;
                }
            }
        }
        return h.Where(v => v > 0).ToList();
    }
}
