public class Solution
{
    public int ReinitializePermutation(int n)
    {
        // follow where the value at position 1 moves; its cycle is the longest one
        int half = n / 2, pos = 1, steps = 0;
        do
        {
            pos = pos < half ? 2 * pos : 2 * (pos - half) + 1;
            steps++;
        } while (pos != 1);
        return steps;
    }
}
