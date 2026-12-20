public class Solution
{
    private static readonly string[] Morse = {
        ".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-",
        ".-..", "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-",
        ".--", "-..-", "-.--", "--.."
    };

    public int UniqueMorseRepresentations(string[] words)
    {
        var codes = new HashSet<string>();
        foreach (var w in words)
        {
            var sb = new System.Text.StringBuilder();
            foreach (char ch in w) sb.Append(Morse[ch - 'a']);
            codes.Add(sb.ToString());
        }
        return codes.Count;
    }
}
