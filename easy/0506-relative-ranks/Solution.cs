public class Solution
{
    public string[] FindRelativeRanks(int[] score)
    {
        string[] medals = { "Gold Medal", "Silver Medal", "Bronze Medal" };
        // Athlete indices from highest score to lowest; position in this order is the place.
        var order = Enumerable.Range(0, score.Length).OrderByDescending(i => score[i]).ToArray();
        var result = new string[score.Length];
        for (int place = 0; place < order.Length; place++)
            result[order[place]] = place < 3 ? medals[place] : (place + 1).ToString();
        return result;
    }
}
