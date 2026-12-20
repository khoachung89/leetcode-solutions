public class Solution
{
    public int GetWinner(int[] arr, int k)
    {
        int champion = arr[0], wins = 0;
        for (int i = 1; i < arr.Length; i++)
        {
            if (arr[i] > champion)
            {
                champion = arr[i];
                wins = 1;
            }
            else
            {
                wins++;
            }
            if (wins == k) return champion;
        }
        // After one pass the champion is the maximum, which never loses again.
        return champion;
    }
}
