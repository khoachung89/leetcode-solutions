public class Solution
{
    public int BrokenCalc(int startValue, int target)
    {
        // Work backwards from target: halve when even, otherwise add 1.
        // long: target + 1 must not overflow when target is near int.MaxValue.
        long t = target;
        int steps = 0;
        while (t > startValue)
        {
            t = t % 2 == 0 ? t / 2 : t + 1;
            steps++;
        }
        // Below startValue only "subtract 1" (forward) / "add 1" (backward) is left.
        return steps + (int)(startValue - t);
    }
}
