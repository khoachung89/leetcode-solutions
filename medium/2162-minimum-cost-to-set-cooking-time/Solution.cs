public class Solution
{
    public int MinCostSetTime(int startAt, int moveCost, int pushCost, int targetSeconds)
    {
        int best = int.MaxValue;
        for (int minutes = 0; minutes < 100; minutes++)
        {
            int seconds = targetSeconds - 60 * minutes;
            if (seconds < 0 || seconds > 99) continue;
            string digits = (minutes * 100 + seconds).ToString(); // leading zeros are never typed
            int total = 0, finger = startAt;
            foreach (char ch in digits)
            {
                int d = ch - '0';
                if (d != finger)
                {
                    total += moveCost;
                    finger = d;
                }
                total += pushCost;
            }
            best = Math.Min(best, total);
        }
        return best;
    }
}
