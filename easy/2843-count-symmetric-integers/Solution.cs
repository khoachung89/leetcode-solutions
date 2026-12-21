public class Solution
{
    public int CountSymmetricIntegers(int low, int high)
    {
        int count = 0;
        for (int x = low; x <= high; x++)
        {
            string s = x.ToString();
            int n = s.Length;
            if (n % 2 == 1) continue;
            int half = n / 2, diff = 0;
            for (int i = 0; i < half; i++) diff += s[i] - s[i + half];
            if (diff == 0) count++;
        }
        return count;
    }
}
