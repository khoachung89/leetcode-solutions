public class Solution
{
    public int[] MaxDepthAfterSplit(string seq)
    {
        var answer = new int[seq.Length];
        int depth = 0;
        for (int i = 0; i < seq.Length; i++)
        {
            if (seq[i] == '(')
            {
                depth++;
                answer[i] = depth % 2; // odd levels go to one string, even levels to the other
            }
            else
            {
                answer[i] = depth % 2; // a ')' closes the level of its own '('
                depth--;
            }
        }
        return answer;
    }
}
