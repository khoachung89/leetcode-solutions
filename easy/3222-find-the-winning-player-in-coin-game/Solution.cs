public class Solution
{
    public string LosingPlayer(int x, int y)
    {
        // every move uses one 75 coin and four 10 coins
        int turns = Math.Min(x, y / 4);
        return turns % 2 == 1 ? "Alice" : "Bob";
    }
}
