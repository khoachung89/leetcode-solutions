public class Solution
{
    public int[] FindEvenNumbers(int[] digits)
    {
        var have = new int[10];
        foreach (int d in digits) have[d]++;
        var result = new List<int>();
        // Try every candidate instead of every arrangement of the digits.
        for (int num = 100; num < 1000; num += 2)
        {
            var need = new int[10];
            need[num / 100]++;
            need[num / 10 % 10]++;
            need[num % 10]++;
            bool ok = true;
            for (int d = 0; d < 10 && ok; d++) if (need[d] > have[d]) ok = false;
            if (ok) result.Add(num);
        }
        return result.ToArray();
    }
}
