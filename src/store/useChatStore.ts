// ============================================================
// CyberPath AI — Chat Store
// ============================================================

import { create } from 'zustand';
import type { ChatMessage } from '../types';
import { generateId } from '../utils/helpers';

interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  sendMessage: (content: string) => void;
  clearChat: () => void;
}

const CHAT_KEY = 'cyberpath-chat';

function loadMessages(): ChatMessage[] {
  try {
    const data = localStorage.getItem(CHAT_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

function saveMessages(messages: ChatMessage[]) {
  localStorage.setItem(CHAT_KEY, JSON.stringify(messages));
}

const responses: Record<string, string> = {
  'sql injection': `**SQL Injection** is a web security vulnerability that allows an attacker to interfere with database queries.

### How it works:
1. An attacker inserts malicious SQL code into input fields
2. The application executes the modified query
3. The attacker can read, modify, or delete data

### Example:
\`\`\`sql
-- Normal query
SELECT * FROM users WHERE username = 'admin' AND password = 'pass123'

-- Injected query
SELECT * FROM users WHERE username = 'admin' OR '1'='1' -- ' AND password = ''
\`\`\`

### Prevention:
- Use **parameterized queries** (prepared statements)
- Input validation and sanitization
- Use ORM frameworks
- Implement least privilege database access

### Practice:
- [PortSwigger SQL Injection Labs](https://portswigger.net/web-security/sql-injection)
- [DVWA](https://github.com/digininja/DVWA)
- [SQLi-labs](https://github.com/Audi-1/sqli-labs)`,

  'start': `Great question! Here's a **roadmap to start learning cybersecurity**:

### Phase 1: Foundations (Month 1-2)
1. **Networking** — Learn TCP/IP, DNS, HTTP, subnetting
   - 📺 [Professor Messer Network+](https://www.professormesser.com/)
   - 📖 [Cisco Networking Basics](https://skillsforall.com/)

2. **Linux** — Command line, file system, permissions
   - 🔧 [OverTheWire Bandit](https://overthewire.org/wargames/bandit/)
   - 📺 [Linux Journey](https://linuxjourney.com/)

3. **Python** — Scripting for automation
   - 📖 [Automate the Boring Stuff](https://automatetheboringstuff.com/)

### Phase 2: Core Security (Month 3-4)
4. **Web Security** — OWASP Top 10
5. **Ethical Hacking** — Nmap, Burp Suite, Metasploit

### Phase 3: Specialize (Month 5+)
6. Choose: SOC Analyst, Pentester, Cloud Security, etc.

💡 **Tip**: Start with the **SOC Analyst** path — it's the most beginner-friendly and has the most job openings!`,

  'soc analyst': `## SOC Analyst Career Path 🛡️

A **Security Operations Center (SOC) Analyst** monitors and defends an organization's IT infrastructure.

### Salary Range: $55,000 - $95,000/year

### Required Skills:
- Network traffic analysis
- SIEM tools (Splunk, QRadar, ELK)
- Log analysis
- Incident response
- Threat intelligence
- Windows/Linux administration

### Certifications:
1. **CompTIA Security+** (entry-level)
2. **CompTIA CySA+** (intermediate)
3. **Splunk Core Certified User** (free!)
4. **BTL1** (Blue Team Level 1)

### Free Resources:
- 🎓 [Cybrary SOC Analyst Path](https://www.cybrary.it/)
- 🔬 [LetsDefend](https://letsdefend.io/)
- 📺 [John Hammond YouTube](https://www.youtube.com/@_JohnHammond)
- 🔧 [Splunk Free Training](https://www.splunk.com/en_us/training/free-courses.html)

### Projects to Build:
1. Set up a home lab with Security Onion
2. Analyze pcap files with Wireshark
3. Create SIEM detection rules
4. Write an incident response report`,

  'mitre': `## MITRE ATT&CK Framework 🎯

The **MITRE ATT&CK** (Adversarial Tactics, Techniques, and Common Knowledge) framework is a globally-accessible knowledge base of adversary behaviors.

### Key Components:

| Component | Description |
|-----------|-------------|
| **Tactics** | The "why" — adversary's goals (14 tactics) |
| **Techniques** | The "how" — methods to achieve goals (200+) |
| **Sub-techniques** | More specific implementations |
| **Procedures** | Real-world examples from threat groups |

### The 14 Tactics:
1. Reconnaissance
2. Resource Development
3. Initial Access
4. Execution
5. Persistence
6. Privilege Escalation
7. Defense Evasion
8. Credential Access
9. Discovery
10. Lateral Movement
11. Collection
12. Command and Control
13. Exfiltration
14. Impact

### Resources:
- 🌐 [MITRE ATT&CK Website](https://attack.mitre.org/)
- 📖 [ATT&CK Navigator](https://mitre-attack.github.io/attack-navigator/)
- 🎓 [MITRE ATT&CK Training](https://attack.mitre.org/resources/training/)`,

  'firewall': `## How Firewalls Work 🧱

A **firewall** is a network security device that monitors and filters incoming and outgoing network traffic based on security rules.

### Types of Firewalls:

1. **Packet Filtering** — Examines packets at the network layer
   - Checks source/destination IP, port, protocol
   - Fast but basic

2. **Stateful Inspection** — Tracks active connections
   - Understands connection state (NEW, ESTABLISHED, RELATED)
   - More secure than packet filtering

3. **Application Layer (WAF)** — Inspects application data
   - Can detect SQL injection, XSS, etc.
   - Used for web application protection

4. **Next-Gen Firewall (NGFW)** — All of the above plus:
   - Deep packet inspection
   - Intrusion prevention
   - SSL inspection
   - Application awareness

### Example Rule (iptables):
\`\`\`bash
# Allow incoming SSH
iptables -A INPUT -p tcp --dport 22 -j ACCEPT

# Block all other incoming traffic
iptables -A INPUT -j DROP
\`\`\`

### Practice:
- Set up pfSense in a home lab
- Learn iptables/nftables on Linux
- Try the [TryHackMe Network Services room](https://tryhackme.com/)`,

  'certification': `## Top Cybersecurity Certifications 📜

### Entry Level:
| Cert | Cost | Difficulty | Best For |
|------|------|------------|----------|
| **CompTIA Security+** | $392 | ⭐⭐ | General security |
| **Google Cybersecurity Certificate** | Free (Coursera) | ⭐ | Complete beginners |
| **ISC2 CC** | Free exam | ⭐ | Getting started |

### Intermediate:
| Cert | Cost | Difficulty | Best For |
|------|------|------------|----------|
| **CompTIA CySA+** | $392 | ⭐⭐⭐ | SOC Analysts |
| **CEH** | $1,199 | ⭐⭐⭐ | Ethical Hacking |
| **BTL1** | $499 | ⭐⭐⭐ | Blue Team |

### Advanced:
| Cert | Cost | Difficulty | Best For |
|------|------|------------|----------|
| **OSCP** | $1,599 | ⭐⭐⭐⭐⭐ | Penetration Testing |
| **CISSP** | $749 | ⭐⭐⭐⭐ | Security Management |

### Free Certifications:
1. ✅ Google Cybersecurity Professional Certificate
2. ✅ ISC2 Certified in Cybersecurity (CC)
3. ✅ Splunk Core Certified User
4. ✅ AWS Cloud Practitioner (free training)

💡 Start with **Security+** or the **Google Certificate** for best ROI!`,

  'penetration testing': `## Penetration Testing Tools & Methodology 🔓

### The 5 Phases of Pentesting:
1. **Reconnaissance** — Gathering information
2. **Scanning** — Finding vulnerabilities
3. **Exploitation** — Gaining access
4. **Post-Exploitation** — Maintaining access, pivoting
5. **Reporting** — Documenting findings

### Essential Tools:
| Tool | Purpose |
|------|---------|
| **Nmap** | Network scanning |
| **Burp Suite** | Web app testing |
| **Metasploit** | Exploitation framework |
| **John the Ripper** | Password cracking |
| **Gobuster** | Directory bruteforcing |
| **Wireshark** | Packet analysis |
| **SQLMap** | SQL injection automation |
| **Hydra** | Brute force attacks |

### Practice Platforms (Free):
- 🎯 [HackTheBox Free Labs](https://www.hackthebox.com/)
- 🎯 [TryHackMe Free Rooms](https://tryhackme.com/)
- 🎯 [PortSwigger Academy](https://portswigger.net/web-security)
- 🎯 [VulnHub](https://www.vulnhub.com/)
- 🎯 [PicoCTF](https://picoctf.org/)`,

  'resume': `## Cybersecurity Resume Tips 📄

### Structure:
1. **Contact Info** — Name, email, LinkedIn, GitHub
2. **Summary** — 2-3 sentences highlighting your focus
3. **Skills** — Technical skills grouped by category
4. **Certifications** — List with dates
5. **Projects** — Hands-on work (most important for beginners!)
6. **Experience** — Relevant work/internships
7. **Education** — Degree, relevant courses

### Key Tips:
- ✅ Include **home lab projects** — they show initiative
- ✅ List specific tools: Wireshark, Splunk, Nmap, Burp Suite
- ✅ Quantify achievements: "Analyzed 500+ security alerts"
- ✅ Use action verbs: Configured, Monitored, Investigated
- ❌ Don't list "ethical hacking" without context
- ❌ Avoid generic skills like "Microsoft Office"

### Example Projects for Resume:
1. Built a SIEM home lab with Splunk/ELK
2. Completed 50+ TryHackMe rooms
3. Set up Active Directory lab environment
4. Wrote custom Python security scripts
5. Participated in CTF competitions`,
};

function getAIResponse(message: string): string {
  const lower = message.toLowerCase();
  
  if (lower.includes('sql injection') || lower.includes('sqli')) return responses['sql injection'];
  if (lower.includes('start') || lower.includes('begin') || lower.includes('how to learn') || lower.includes('roadmap') || lower.includes('study plan')) return responses['start'];
  if (lower.includes('soc analyst') || lower.includes('soc ')) return responses['soc analyst'];
  if (lower.includes('mitre') || lower.includes('att&ck') || lower.includes('attack framework')) return responses['mitre'];
  if (lower.includes('firewall')) return responses['firewall'];
  if (lower.includes('certif') || lower.includes('cert ')) return responses['certification'];
  if (lower.includes('pentest') || lower.includes('penetration') || lower.includes('pen test')) return responses['penetration testing'];
  if (lower.includes('resume') || lower.includes('cv ') || lower.includes('job application')) return responses['resume'];

  if (lower.includes('java'))
    return `## Java Programming & Security ☕\n\nJava is a class-based, object-oriented language that runs on the JVM. Here is how to write secure Java code:\n\n### 1. Avoid Unsafe Deserialization:\nUnsafe deserialization occurs when readObject() is called on untrusted inputs. Use secure object validation libraries or avoid Java serialization entirely by using JSON/Protobuf.\n\n### 2. Prevent SQL Injection:\nAlways use PreparedStatements instead of String concatenation:\n\`\`\`java\n// SECURE\nString query = "SELECT * FROM users WHERE username = ?";\nPreparedStatement pstmt = conn.prepareStatement(query);\npstmt.setString(1, inputUser);\nResultSet results = pstmt.executeQuery();\n\`\`\`\n\n### 3. Handle Exceptions Safely:\nNever leak stack traces to users. Catch specific exceptions and log details internally:\n\`\`\`java\ntry {\n    // code\n} catch (IOException e) {\n    logger.error("IO Failure", e);\n    throw new CustomException("An internal error occurred.");\n}\n\`\`\``;

  if (lower.includes('c++') || lower.includes(' c ') || lower.includes('pointer') || lower.includes('overflow'))
    return `## C/C++ Memory Management & Safety ⚙️\n\nC and C++ are powerful systems languages, but they lack built-in memory safety, leading to bugs like buffer overflows and memory leaks.\n\n### 1. Understanding Pointers:\nA pointer stores the memory address of another variable:\n\`\`\`cpp\nint val = 42;\nint* ptr = &val; // ptr stores address of val\nstd::cout << *ptr; // Dereferencing outputs 42\n\`\`\`\n\n### 2. Buffer Overflows:\nOccurs when writing more data than a buffer can hold. Unsafe functions like \`strcpy\` do not check bounds. Use \`strncpy\` or \`std::string\` instead.\n\n### 3. Stack vs Heap:\n- **Stack**: Automatic memory allocation. Very fast, but limited in size. Variables are destroyed when scope exits.\n- **Heap**: Manual allocation (\`malloc\` or \`new\`). Must be manually freed (\`free\` or \`delete\`) to avoid memory leaks.`;

  if (lower.includes('go ') || lower.includes('golang') || lower.includes('goroutine') || lower.includes('concurrency'))
    return `## Go Concurrency & Security 🐹\n\nGo (Golang) is built for high-concurrency systems, using Goroutines and Channels for multi-threading.\n\n### 1. Goroutines:\nGoroutines are extremely lightweight threads managed by the Go runtime. Spawn them using the \`go\` keyword:\n\`\`\`go\ngo processNetworkTraffic()\n\`\`\`\n\n### 2. Channels:\nChannels are the pipes that connect concurrent goroutines, allowing safe communication and data passing:\n\`\`\`go\nch := make(chan string)\ngo func() {\n    ch <- "data processed"\n}()\nmsg := <-ch // blocks until data is sent\n\`\`\`\n\n### 3. Defer Resource Cleanup:\nAlways defer cleanup operations directly after acquiring resources (files, network connections):\n\`\`\`go\nresp, err := http.Get(url)\nif err != nil { return err }\ndefer resp.Body.Close() // runs when surrounding function exits\n\`\`\``;

  if (lower.includes('rust') || lower.includes('borrow') || lower.includes('ownership') || lower.includes('lifetime'))
    return `## Rust Safety & Memory Models 🦀\n\nRust is a memory-safe systems language that compiles to fast machine code without a garbage collector, using a strict ownership model.\n\n### 1. Ownership Rules:\n1. Each value has a single owner variable.\n2. When the owner goes out of scope, the value is automatically dropped.\n3. Moving transfers ownership: \`let s2 = s1;\` moves value from \`s1\` to \`s2\`, making \`s1\` invalid.\n\n### 2. Borrowing & References:\nBorrowing allows you to access a value without taking ownership. Rules:\n- You can have any number of immutable references (\`&T\`).\n- OR you can have exactly one mutable reference (\`&mut T\`).\n- Never both at the same time! This prevents data races at compile time.\n\n### 3. Option & Result:\nRust handles errors and nulls explicitly. There is no \`null\` pointer. Instead, use \`Option<T>\` (Some/None) and \`Result<T, E>\` (Ok/Err) with pattern matching.`;

  if (lower.includes('xss') || lower.includes('cross-site scripting'))
    return `**Cross-Site Scripting (XSS)** is a vulnerability where an attacker injects malicious scripts into web pages viewed by other users.\n\n### Types:\n1. **Reflected XSS** — Script in URL parameters\n2. **Stored XSS** — Script saved in database\n3. **DOM-based XSS** — Client-side manipulation\n\n### Prevention:\n- Input sanitization\n- Content Security Policy (CSP)\n- Output encoding\n\n🔗 Practice at [PortSwigger XSS Labs](https://portswigger.net/web-security/cross-site-scripting)`;

  if (lower.includes('phishing'))
    return `**Phishing** is a social engineering attack where attackers send fraudulent messages to trick victims into revealing sensitive information.\n\n### Types:\n- **Email phishing** — Mass emails\n- **Spear phishing** — Targeted attacks\n- **Whaling** — Targeting executives\n- **Smishing** — SMS phishing\n- **Vishing** — Voice phishing\n\n### Detection:\n- Check sender email carefully\n- Hover over links before clicking\n- Look for urgency/pressure tactics\n- Verify with the sender directly\n\n🔗 Practice: [PhishMe](https://cofense.com/) | [Google Phishing Quiz](https://phishingquiz.withgoogle.com/)`;

  if (lower.includes('linux'))
    return `## Essential Linux for Cybersecurity 🐧\n\n### Key Commands:\n\`\`\`bash\n# Navigation\nls -la    # List all files with details\ncd /etc   # Change directory\nfind / -name "*.log"  # Find files\n\n# Permissions\nchmod 755 script.sh\nchown user:group file\n\n# Networking\nifconfig / ip addr\nnetstat -tlnp\nss -tlnp\nnmap -sV target\n\n# Process Management\nps aux | grep process\nkill -9 PID\n\`\`\`\n\n### Free Learning:\n- 🎮 [OverTheWire Bandit](https://overthewire.org/wargames/bandit/)\n- 📖 [Linux Journey](https://linuxjourney.com/)\n- 🎓 [TryHackMe Linux Fundamentals](https://tryhackme.com/)`;

  if (lower.includes('python'))
    return `## Python for Cybersecurity 🐍\n\n### Key Libraries:\n- **Scapy** — Packet manipulation\n- **Requests** — HTTP requests\n- **Beautiful Soup** — Web scraping\n- **Paramiko** — SSH automation\n- **Cryptography** — Encryption/decryption\n- **Socket** — Network programming\n\n### Example - Port Scanner:\n\`\`\`python\nimport socket\n\ndef scan_ports(target, ports):\n    for port in ports:\n        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n        sock.settimeout(1)\n        result = sock.connect_ex((target, port))\n        if result == 0:\n            print(f"Port {port}: OPEN")\n        sock.close()\n\nscan_ports("scanme.nmap.org", range(1, 1025))\n\`\`\`\n\n### Free Resources:\n- 📖 [Automate the Boring Stuff](https://automatetheboringstuff.com/)\n- 🎓 [Python for Everybody](https://www.py4e.com/)`;

  return `Great question! Here's what I can help you with:\n\n🔐 **Cybersecurity Topics**: SQL injection, XSS, phishing, networking, Linux, Python, and more\n\n🗺️ **Career Guidance**: SOC Analyst, Pentester, Cloud Security paths\n\n📜 **Certifications**: Which ones to get and in what order\n\n🛠️ **Tools**: How to use Nmap, Burp Suite, Wireshark, Splunk\n\n📄 **Job Prep**: Resume tips, interview questions, mock interviews\n\n💡 Try asking me:\n- "How do I start learning cybersecurity?"\n- "Explain SQL injection"\n- "What certifications should I get?"\n- "How does a firewall work?"\n- "Help me prepare for a SOC Analyst interview"\n\nI'm here to help you on your cybersecurity journey! 🚀`;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: loadMessages(),
  isLoading: false,

  sendMessage: (content) => {
    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      messages: [...state.messages, userMsg],
      isLoading: true,
    }));

    // Simulate AI response delay
    setTimeout(() => {
      const response = getAIResponse(content);
      const assistantMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      };
      
      set((state) => {
        const messages = [...state.messages, assistantMsg];
        saveMessages(messages);
        return { messages, isLoading: false };
      });
    }, 800 + Math.random() * 1200);
  },

  clearChat: () => {
    saveMessages([]);
    set({ messages: [] });
  },
}));
