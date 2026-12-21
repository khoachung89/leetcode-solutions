public class Solution
{
    public char KthCharacter(int k)
    {
        // Each set bit of k - 1 means the character came from a shifted copy once.
        int shifts = System.Numerics.BitOperations.PopCount((uint)(k - 1));
        return (char)('a' + shifts % 26);
    }
}
