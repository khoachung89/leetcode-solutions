public class Solution
{
    public int ButtonWithLongestTime(int[][] events)
    {
        int bestIndex = events[0][0], bestTime = events[0][1];
        for (int k = 1; k < events.Length; k++)
        {
            int index = events[k][0];
            int duration = events[k][1] - events[k - 1][1];
            if (duration > bestTime || (duration == bestTime && index < bestIndex))
            {
                bestIndex = index;
                bestTime = duration;
            }
        }
        return bestIndex;
    }
}
