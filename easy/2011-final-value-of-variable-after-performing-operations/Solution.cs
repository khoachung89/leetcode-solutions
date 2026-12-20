public class Solution
{
    public int FinalValueAfterOperations(string[] operations)
    {
        int x = 0;
        // every operation has its sign in the middle: "++X", "X++", "--X", "X--"
        foreach (var op in operations) x += op[1] == '+' ? 1 : -1;
        return x;
    }
}
