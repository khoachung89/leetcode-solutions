public class Solution
{
    public int DigitFrequencyScore(int n)
    {
        // summing d * freq(d) over distinct digits is just the sum of all digits
        int score = 0;
        while (n > 0)
        {
            score += n % 10;
            n /= 10;
        }
        return score;
    }
}
