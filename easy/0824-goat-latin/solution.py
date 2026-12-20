class Solution:
    def toGoatLatin(self, sentence: str) -> str:
        vowels = set("aeiouAEIOU")
        out = []
        for i, word in enumerate(sentence.split(" ")):
            if word[0] not in vowels:
                word = word[1:] + word[0]  # move the leading consonant to the end
            out.append(word + "ma" + "a" * (i + 1))  # word i (1-based) gets i a's
        return " ".join(out)
