"""
Unit tests for the LinkDetector class.
"""

import unittest
from besafed.detector import LinkDetector


class TestLinkDetector(unittest.TestCase):
    """Test cases for LinkDetector."""

    def setUp(self):
        """Set up test fixtures."""
        self.detector = LinkDetector()

    def test_safe_link(self):
        """Test detection of safe legitimate links."""
        result = self.detector.check_link("https://github.com")
        self.assertTrue(result["is_safe"])
        self.assertEqual(result["risk_level"], "safe")

    def test_url_shortener_detection(self):
        """Test detection of URL shorteners."""
        result = self.detector.check_link("https://bit.ly/fake-link")
        self.assertFalse(result["is_safe"])
        self.assertIn("shortener", result["reasons"][0].lower())

    def test_suspicious_keywords(self):
        """Test detection of suspicious keywords."""
        result = self.detector.check_link(
            "https://example.com/free-gift-claim-now"
        )
        self.assertFalse(result["is_safe"])

    def test_risky_tld(self):
        """Test detection of risky TLDs."""
        result = self.detector.check_link("https://scamsite.tk")
        self.assertFalse(result["is_safe"])
        self.assertIn("TLD", result["reasons"][0])

    def test_ip_address_detection(self):
        """Test detection of IP addresses."""
        result = self.detector.check_link("http://192.168.1.1")
        self.assertFalse(result["is_safe"])

    def test_invalid_url(self):
        """Test handling of invalid URLs."""
        result = self.detector.check_link("not a valid url")
        self.assertFalse(result["is_safe"])
        self.assertEqual(result["risk_level"], "critical")

    def test_score_calculation(self):
        """Test risk score calculation."""
        result = self.detector.check_link(
            "https://bit.ly/claim-free-gift-now"
        )
        self.assertGreater(result["score"], 0)
        self.assertLessEqual(result["score"], 100)

    def test_multiple_risk_factors(self):
        """Test detection with multiple risk factors."""
        # URL with shortener + suspicious keywords + risky TLD
        result = self.detector.check_link(
            "https://bit.ly/claim-prize-reward-gift-win-tk"
        )
        self.assertFalse(result["is_safe"])
        self.assertGreater(len(result["reasons"]), 0)


if __name__ == "__main__":
    unittest.main()
