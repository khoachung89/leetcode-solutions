public class Solution
{
    public string LargestTimeFromDigits(int[] arr)
    {
        int best = -1; // best time found, in minutes since 00:00
        // Try every ordering of the four positions (4! = 24 of them).
        for (int i = 0; i < 4; i++)
            for (int j = 0; j < 4; j++)
                for (int k = 0; k < 4; k++)
                {
                    if (i == j || j == k || i == k) continue;
                    int m = 6 - i - j - k; // the remaining index
                    int hours = arr[i] * 10 + arr[j];
                    int minutes = arr[k] * 10 + arr[m];
                    if (hours < 24 && minutes < 60) best = Math.Max(best, hours * 60 + minutes);
                }
        if (best < 0) return "";
        return $"{best / 60:D2}:{best % 60:D2}";
    }
}
