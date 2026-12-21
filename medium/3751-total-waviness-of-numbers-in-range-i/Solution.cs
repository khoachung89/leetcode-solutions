public class Solution
{
    public int TotalWaviness(int num1, int num2)
    {
        int total = 0;
        for (int x = num1; x <= num2; x++)
        {
            string d = x.ToString();
            // only inner digits can be peaks or valleys
            for (int i = 1; i < d.Length - 1; i++)
            {
                if ((d[i] > d[i - 1] && d[i] > d[i + 1]) || (d[i] < d[i - 1] && d[i] < d[i + 1])) total++;
            }
        }
        return total;
    }
}
