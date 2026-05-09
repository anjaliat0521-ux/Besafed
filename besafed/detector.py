"""
Core link detection engine for Besafed.

This module contains the main LinkDetector class that analyzes URLs
for suspicious patterns and fraud indicators.
"""

import re
from urllib.parse import urlparse, parse_qs
from typing import Dict, List, Any


class LinkDetector:
    """Main class for detecting unauthorized and fraudulent links."""

    def __init__(self):
        """Initialize the LinkDetector with patterns and databases."""
        self.suspicious_keywords = [
            "free gift",
            "claim now",
            "limited time",
            "congratulations",
            "you won",
            "click here",
            "verify account",
            "confirm identity",
            "unusual activity",
            "update payment",
            "act now",
            "prize",
            "reward",
            "claim prize",
            "exclusive offer",
            "too good to be true",
            "urgent",
            "verify credentials",
        ]

        self.url_shorteners = [
            "bit.ly",
            "tinyurl.com",
            "short.link",
            "ow.ly",
            "buff.ly",
            "adf.ly",
            "goo.gl",
            "is.gd",
            "tr.im",
            "tiny.cc",
        ]

        self.suspicious_domains = [
            "bit.do",
            "linkvertise.com",
            "clk.sh",
            "clicksor.com",
        ]

        self.risky_tlds = ["tk", "ml", "ga", "cf"]  # Known abused TLDs

    def check_link(self, url: str) -> Dict[str, Any]:
        """
        Analyze a link for suspicious characteristics.

        Args:
            url: The URL to check

        Returns:
            Dictionary containing:
            - is_safe: Boolean indicating if link is safe
            - risk_level: String (safe, low, medium, high, critical)
            - score: Numerical risk score (0-100)
            - reasons: List of reasons why link is flagged
            - details: Additional analysis details
        """
        reasons = []
        score = 0

        try:
            parsed = urlparse(url)
        except Exception as e:
            return {
                "is_safe": False,
                "risk_level": "critical",
                "score": 100,
                "reasons": [f"Invalid URL format: {str(e)}"],
                "details": {},
            }

        # Check 1: URL Shorteners
        if self._is_url_shortener(url, parsed):
            reasons.append("Uses URL shortener (hides destination)")
            score += 25

        # Check 2: Suspicious Keywords in URL
        if self._has_suspicious_keywords(url):
            reasons.append("Contains suspicious keywords in URL")
            score += 15

        # Check 3: Suspicious Domain
        if self._is_suspicious_domain(parsed.netloc):
            reasons.append("Domain is known to host malicious content")
            score += 30

        # Check 4: Risky TLD
        if self._has_risky_tld(parsed.netloc):
            reasons.append("Uses high-risk top-level domain")
            score += 20

        # Check 5: Suspicious Query Parameters
        if self._has_suspicious_params(parsed):
            reasons.append("Suspicious query parameters detected")
            score += 15

        # Check 6: IP Address instead of Domain
        if self._is_ip_address(parsed.netloc):
            reasons.append("Uses IP address instead of domain name")
            score += 20

        # Check 7: Port Manipulation
        if self._has_suspicious_port(parsed):
            reasons.append("Uses non-standard port")
            score += 10

        # Determine risk level
        risk_level = self._calculate_risk_level(score)
        is_safe = risk_level == "safe"

        return {
            "is_safe": is_safe,
            "risk_level": risk_level,
            "score": min(score, 100),
            "reasons": reasons,
            "details": {
                "domain": parsed.netloc,
                "path": parsed.path,
                "has_params": bool(parsed.query),
                "protocol": parsed.scheme,
            },
        }

    def _is_url_shortener(self, url: str, parsed) -> bool:
        """Check if URL uses a shortener service."""
        for shortener in self.url_shorteners:
            if shortener in url.lower():
                return True
        return False

    def _has_suspicious_keywords(self, url: str) -> bool:
        """Check if URL contains suspicious keywords."""
        url_lower = url.lower()
        for keyword in self.suspicious_keywords:
            if keyword in url_lower:
                return True
        return False

    def _is_suspicious_domain(self, domain: str) -> bool:
        """Check if domain is in suspicious list."""
        domain_lower = domain.lower()
        for suspicious in self.suspicious_domains:
            if suspicious in domain_lower:
                return True
        return False

    def _has_risky_tld(self, domain: str) -> bool:
        """Check if domain uses a risky TLD."""
        domain_lower = domain.lower()
        for tld in self.risky_tlds:
            if domain_lower.endswith(f".{tld}"):
                return True
        return False

    def _has_suspicious_params(self, parsed) -> bool:
        """Check for suspicious query parameters."""
        if not parsed.query:
            return False

        suspicious_params = ["redirect", "go", "url", "track", "ref"]
        params = parse_qs(parsed.query)

        for param in suspicious_params:
            if param in params:
                return True

        return False

    def _is_ip_address(self, domain: str) -> bool:
        """Check if domain is an IP address."""
        ip_pattern = r"^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}(:\d+)?$"
        return bool(re.match(ip_pattern, domain))

    def _has_suspicious_port(self, parsed) -> bool:
        """Check for non-standard ports."""
        if not parsed.port:
            return False

        standard_ports = {80, 443, 8080, 8443}
        return parsed.port not in standard_ports

    def _calculate_risk_level(self, score: int) -> str:
        """Convert numerical score to risk level."""
        if score == 0:
            return "safe"
        elif score <= 20:
            return "low"
        elif score <= 40:
            return "medium"
        elif score <= 70:
            return "high"
        else:
            return "critical"
