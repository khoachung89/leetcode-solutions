public class Solution
{
    public int NumOfMinutes(int n, int headID, int[] manager, int[] informTime)
    {
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int emp = 0; emp < n; emp++)
            if (manager[emp] != -1) children[manager[emp]].Add(emp);

        // Iterative DFS carrying the moment each employee hears the news.
        int best = 0;
        var stack = new Stack<(int Emp, int Time)>();
        stack.Push((headID, 0));
        while (stack.Count > 0)
        {
            var (emp, time) = stack.Pop();
            best = Math.Max(best, time);
            foreach (int child in children[emp]) stack.Push((child, time + informTime[emp]));
        }
        return best;
    }
}
