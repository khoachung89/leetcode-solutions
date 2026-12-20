public class Solution
{
    public int[] ExclusiveTime(int n, IList<string> logs)
    {
        var res = new int[n];
        var stack = new Stack<int>(); // ids of functions that have started but not ended
        int prev = 0;                 // start of the time slice not yet charged to anyone
        foreach (var log in logs)
        {
            var parts = log.Split(':');
            int id = int.Parse(parts[0]);
            int t = int.Parse(parts[2]);
            if (parts[1] == "start")
            {
                if (stack.Count > 0) res[stack.Peek()] += t - prev; // running function owns [prev, t)
                stack.Push(id);
                prev = t;
            }
            else
            {
                res[stack.Pop()] += t - prev + 1; // an end time covers the whole unit t
                prev = t + 1;
            }
        }
        return res;
    }
}
