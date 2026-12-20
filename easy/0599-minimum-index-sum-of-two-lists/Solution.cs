public class Solution
{
    public string[] FindRestaurant(string[] list1, string[] list2)
    {
        var index1 = new Dictionary<string, int>();
        for (int i = 0; i < list1.Length; i++) index1[list1[i]] = i;
        int best = int.MaxValue;
        var result = new List<string>();
        for (int j = 0; j < list2.Length; j++)
        {
            if (!index1.TryGetValue(list2[j], out int i)) continue;
            if (i + j < best)
            {
                best = i + j; // strictly better: start a new answer list
                result.Clear();
                result.Add(list2[j]);
            }
            else if (i + j == best)
            {
                result.Add(list2[j]); // a tie: keep both
            }
        }
        return result.ToArray();
    }
}
