# Besafed - Unauthorized Link Detector

Besafed is a security tool designed to detect and flag unauthorized, suspicious, and fraudulent links that are commonly shared on social media platforms. It helps protect users from phishing scams, fake giveaways, malicious redirects, and other link-based threats.

## 🎯 Purpose

Social media platforms are flooded with suspicious links that promise free gifts, exclusive offers, or quick rewards to lure unsuspecting users. Besafed helps identify these dangerous links and keeps users safe from:
- 🎁 Fake giveaway and prize scams
- 💰 Too-good-to-be-true offers
- 🔗 URL shorteners hiding malicious destinations
- 📲 Phishing links stealing credentials
- 🚫 Unauthorized and malicious redirects

## ✨ Features

- **Link Analysis** - Scan URLs for suspicious patterns and characteristics
- **Scam Detection** - Identify common phishing and scam link formats
- **Real-time Verification** - Check links against known malicious databases
- **Social Media Integration** - Detect common fraudulent sharing patterns
- **Giveaway Detection** - Flag fake giveaway and reward links
- **Risk Scoring** - Assign risk levels to links (Safe, Low, Medium, High, Critical)
- **Reporting System** - Report new suspicious links to the community

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- pip (Python package manager)

### Installation

```bash
git clone https://github.com/anjaliat0521-ux/Besafed.git
cd Besafed
pip install -r requirements.txt
```

### Quick Start

```python
from besafed.detector import LinkDetector

detector = LinkDetector()
result = detector.check_link("https://example-suspicious-link.com")
print(result)
```

## 📋 Usage

### Basic Link Checking

```python
from besafed.detector import LinkDetector

detector = LinkDetector()

# Check a single link
result = detector.check_link("https://bit.ly/claim-free-gift")
print(f"Risk Level: {result['risk_level']}")
print(f"Is Safe: {result['is_safe']}")
print(f"Reasons: {result['reasons']}")
```

### Batch Processing

```python
links = [
    "https://example1.com",
    "https://example2.com",
    "https://example3.com"
]

for link in links:
    result = detector.check_link(link)
    if not result['is_safe']:
        print(f"⚠️  Suspicious: {link}")
```

## 🛡️ How It Works

Besafed uses multiple detection techniques:

1. **Pattern Analysis** - Identifies suspicious URL structures
   - URL shorteners (bit.ly, tinyurl, etc.)
   - Excessive redirects
   - Unusual domain patterns

2. **Domain Reputation** - Checks against known malicious domains
   - Phishing databases
   - Malware distribution sites
   - Known scam domains

3. **Content Analysis** - Scans for common scam keywords and phrases
   - "Free gift", "Claim now", "Limited time"
   - "Congratulations", "You won"
   - Prize and reward related keywords

4. **Behavioral Patterns** - Detects mass sharing and viral scam indicators
   - Viral giveaway patterns
   - Suspicious traffic patterns
   - Social engineering indicators

## 📁 Project Structure

```
Besafed/
├── README.md
├── requirements.txt
├── LICENSE
├── .gitignore
├── besafed/
│   ├── __init__.py
│   ├── detector.py
│   ├── patterns.py
│   └── databases.py
├── tests/
│   ├── __init__.py
│   └── test_detector.py
└── docs/
    └── CONTRIBUTING.md
```

## 🤝 Contributing

We welcome contributions! Please feel free to:
- Submit issues for bugs or feature requests
- Fork the repository and create pull requests
- Improve documentation
- Add new detection patterns

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines.

## ⚠️ Disclaimer

This tool is designed to help identify potentially suspicious links. Always use your own judgment when clicking links online. Enable two-factor authentication on your accounts for maximum security.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Support

For issues, feature requests, or security concerns, please open an issue on GitHub.

---

**Stay Safe Online! 🔒**
