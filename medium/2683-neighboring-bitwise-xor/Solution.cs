public class Solution
{
    public bool DoesValidArrayExist(int[] derived)
    {
        // Every original bit appears in exactly two derived values,
        // so the XOR of all derived values must be 0.
        int x = 0;
        foreach (int d in derived) x ^= d;
        return x == 0;
    }
}
