"""
Pattern definitions for fraud and scam detection.

This module contains regex patterns and keyword lists used
to identify fraudulent and unauthorized links.
"""

import re
from typing import List, Pattern


class FraudPatterns:
    """Collection of patterns for fraud detection."""

    # Giveaway scam patterns
    GIVEAWAY_PATTERNS = [
        r"(instagram|facebook|twitter).*giveaway",
        r"(free|claim).*gift.*prize",
        r"(win|won).*exclusive.*offer",
        r"limited.*time.*offer",
    ]

    # Phishing patterns
    PHISHING_PATTERNS = [
        r"verify.*account",
        r"confirm.*identity",
        r"update.*payment",
        r"unusual.*activity",
        r"security.*alert",
    ]

    # Credential stealing patterns
    CREDENTIAL_PATTERNS = [
        r"enter.*password",
        r"login.*required",
        r"authenticate.*now",
    ]

    # URL patterns
    URL_PATTERNS = {
        "shortened": r"(bit\.ly|tinyurl|ow\.ly|short\.link)",
        "encoded": r"(%[0-9A-F]{2})+",
        "suspicious_chars": r"[^a-zA-Z0-9/:._?=&-]",
    }

    @classmethod
    def compile_patterns(cls) -> dict:
        """Compile all regex patterns."""
        compiled = {}
        for pattern_list_name in [
            "GIVEAWAY_PATTERNS",
            "PHISHING_PATTERNS",
            "CREDENTIAL_PATTERNS",
        ]:
            pattern_list = getattr(cls, pattern_list_name)
            compiled[pattern_list_name] = [
                re.compile(p, re.IGNORECASE) for p in pattern_list
            ]

        return compiled


class KeywordLists:
    """Common keywords found in fraudulent links."""

    GIVEAWAY_KEYWORDS = [
        "free",
        "claim",
        "prize",
        "reward",
        "gift",
        "congratulations",
        "you won",
        "exclusive",
        "limited",
        "today",
        "now",
    ]

    PHISHING_KEYWORDS = [
        "verify",
        "confirm",
        "update",
        "security",
        "alert",
        "urgent",
        "immediate",
        "action required",
    ]

    SUSPICIOUS_KEYWORDS = [
        "click here",
        "act now",
        "don't miss",
        "hurry",
        "before it's gone",
        "too good to be true",
    ]

    @classmethod
    def get_all_keywords(cls) -> List[str]:
        """Get all suspicious keywords."""
        return (
            cls.GIVEAWAY_KEYWORDS
            + cls.PHISHING_KEYWORDS
            + cls.SUSPICIOUS_KEYWORDS
        )
