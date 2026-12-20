public class Solution
{
    public string ReformatDate(string date)
    {
        string[] months = { "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" };
        string[] parts = date.Split(' ');
        int d = int.Parse(parts[0].Substring(0, parts[0].Length - 2)); // drop the ordinal suffix
        int m = Array.IndexOf(months, parts[1]) + 1;
        return $"{parts[2]}-{m:D2}-{d:D2}";
    }
}
