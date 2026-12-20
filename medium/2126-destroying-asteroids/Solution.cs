public class Solution
{
    public bool AsteroidsDestroyed(int mass, int[] asteroids)
    {
        // Always take the smallest remaining asteroid: it is the easiest to beat,
        // and beating it only makes the planet heavier.
        var sorted = (int[])asteroids.Clone();
        Array.Sort(sorted);
        long m = mass; // the sum can exceed int range
        foreach (int a in sorted)
        {
            if (m < a) return false;
            m += a;
        }
        return true;
    }
}
