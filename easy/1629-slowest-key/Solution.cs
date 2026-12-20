public class Solution
{
    public char SlowestKey(int[] releaseTimes, string keysPressed)
    {
        char bestKey = keysPressed[0];
        int bestDur = releaseTimes[0];
        for (int i = 1; i < releaseTimes.Length; i++)
        {
            int dur = releaseTimes[i] - releaseTimes[i - 1];
            char key = keysPressed[i];
            if (dur > bestDur || (dur == bestDur && key > bestKey))
            {
                bestKey = key;
                bestDur = dur;
            }
        }
        return bestKey;
    }
}
