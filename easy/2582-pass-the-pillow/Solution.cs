public class Solution
{
    public int PassThePillow(int n, int time)
    {
        // One sweep from one end to the other takes n - 1 seconds.
        int sweeps = time / (n - 1);
        int step = time % (n - 1);
        // An even number of finished sweeps leaves the pillow at person 1 moving right.
        return sweeps % 2 == 0 ? 1 + step : n - step;
    }
}
