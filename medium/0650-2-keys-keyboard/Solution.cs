public class Solution
{
    public int MinSteps(int n)
    {
        int steps = 0;
        for (int d = 2; n > 1; d++)
        {
            while (n % d == 0)
            {
                steps += d; // one Copy All plus (d - 1) Pastes multiplies the count by d
                n /= d;
            }
        }
        return steps;
    }
}
