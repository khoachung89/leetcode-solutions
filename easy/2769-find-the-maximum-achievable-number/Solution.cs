public class Solution
{
    public int TheMaximumAchievableX(int num, int t)
    {
        // each operation moves x down by one and num up by one: the gap closes by 2
        return num + 2 * t;
    }
}
