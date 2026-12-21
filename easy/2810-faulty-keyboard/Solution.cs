using System.Text;

public class Solution
{
    public string FinalString(string s)
    {
        // The text is reverse(front) + back, read backwards while `flipped` is true.
        var front = new List<char>();
        var back = new List<char>();
        bool flipped = false;
        foreach (char ch in s)
        {
            if (ch == 'i') flipped = !flipped;
            else if (flipped) front.Add(ch); // appending to the reversed text = prepending to the stored one
            else back.Add(ch);
        }
        front.Reverse();
        front.AddRange(back);
        if (flipped) front.Reverse();
        return new string(front.ToArray());
    }
}
