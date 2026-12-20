public class Solution
{
    public int MinimumOperations(int[] nums, int start, int goal)
    {
        var seen = new bool[1001];
        seen[start] = true;
        var queue = new Queue<int>();
        queue.Enqueue(start);
        int steps = 0;
        var candidates = new int[3];
        while (queue.Count > 0)
        {
            steps++;
            for (int size = queue.Count; size > 0; size--)
            {
                int x = queue.Dequeue();
                foreach (int num in nums)
                {
                    candidates[0] = x + num;
                    candidates[1] = x - num;
                    candidates[2] = x ^ num;
                    foreach (int y in candidates)
                    {
                        if (y == goal) return steps;
                        if (y >= 0 && y <= 1000 && !seen[y])
                        {
                            seen[y] = true;
                            queue.Enqueue(y);
                        }
                    }
                }
            }
        }
        return -1;
    }
}
