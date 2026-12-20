from typing import List


class Solution:
    def largestWordCount(self, messages: List[str], senders: List[str]) -> str:
        words = {}
        for msg, who in zip(messages, senders):
            # words are separated by single spaces: count = spaces + 1
            words[who] = words.get(who, 0) + msg.count(" ") + 1
        best = ""
        for who, cnt in words.items():
            # more words wins; on a tie the lexicographically larger name wins
            if best == "" or cnt > words[best] or (cnt == words[best] and who > best):
                best = who
        return best
