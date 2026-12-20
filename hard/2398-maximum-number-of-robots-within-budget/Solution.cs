public class Solution
{
    public int MaximumRobots(int[] chargeTimes, int[] runningCosts, long budget)
    {
        int n = chargeTimes.Length;
        var dq = new int[n]; // indices, chargeTimes decreasing from head to tail
        int head = 0, tail = 0, best = 0, left = 0;
        long runSum = 0;
        for (int right = 0; right < n; right++)
        {
            while (tail > head && chargeTimes[dq[tail - 1]] <= chargeTimes[right]) tail--;
            dq[tail++] = right;
            runSum += runningCosts[right];
            // shrink while the window [left, right] is too expensive
            while (tail > head && chargeTimes[dq[head]] + (long)(right - left + 1) * runSum > budget)
            {
                if (dq[head] == left) head++;
                runSum -= runningCosts[left];
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
