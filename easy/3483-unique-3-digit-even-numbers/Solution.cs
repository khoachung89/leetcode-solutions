public class Solution
{
    public int TotalNumbers(int[] digits)
    {
        var have = new int[10];
        foreach (int d in digits) have[d]++;
        int count = 0;
        for (int num = 100; num < 1000; num += 2)
        {
            var need = new int[10];
            need[num / 100]++;
            need[num / 10 % 10]++;
            need[num % 10]++;
            bool ok = true;
            for (int d = 0; d < 10 && ok; d++) if (have[d] < need[d]) ok = false;
            if (ok) count++;
        }
        return count;
    }
}
