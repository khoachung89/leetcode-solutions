public class Solution
{
    public bool CanAliceWin(int n)
    {
        int take = 10;
        bool aliceTurn = true;
        while (take > 0 && n >= take)
        {
            n -= take;
            take--;
            aliceTurn = !aliceTurn;
        }
        // the player whose turn it is now cannot move and loses
        return !aliceTurn;
    }
}
