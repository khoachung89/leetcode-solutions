public class Solution
{
    public int NumFriendRequests(int[] ages)
    {
        var count = new int[121];
        foreach (int age in ages) count[age]++;
        var prefix = new int[121]; // prefix[a] = number of people aged <= a
        for (int a = 1; a <= 120; a++) prefix[a] = prefix[a - 1] + count[a];

        int total = 0;
        for (int a = 15; a <= 120; a++) // below 15 nobody qualifies (a / 2 + 7 >= a)
        {
            if (count[a] == 0) continue;
            // x may ask y when a / 2 + 7 < age(y) <= a
            int inRange = prefix[a] - prefix[a / 2 + 7];
            total += count[a] * (inRange - 1); // minus 1: nobody asks themselves
        }
        return total;
    }
}
