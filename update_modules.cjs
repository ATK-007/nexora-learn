const fs = require('fs');
const path = require('path');

const modulesFilePath = path.join(__dirname, 'src', 'data', 'modules.ts');
let content = fs.readFileSync(modulesFilePath, 'utf8');

// 1. Add extra resources to existing modules
const netTarget = `      { id: 'net-r8', title: 'CCNA Study Guide — Free', url: 'https://www.computernetworkingnotes.com/ccna-study-guide/', type: 'documentation', source: 'NetworkingNotes', description: 'Free CCNA study materials', free: true, rating: 4.5 },
    ],`;
const netReplacement = `      { id: 'net-r8', title: 'CCNA Study Guide — Free', url: 'https://www.computernetworkingnotes.com/ccna-study-guide/', type: 'documentation', source: 'NetworkingNotes', description: 'Free CCNA study materials', free: true, rating: 4.5 },
      { id: 'net-r9', title: 'NIST Guide to Enterprise Telework/VPN Security', url: 'https://csrc.nist.gov/publications/detail/sp/800-46/rev-2/final', type: 'documentation', source: 'NIST', description: 'Guidelines for securing VPNs and remote access.', free: true, rating: 4.6 },
      { id: 'net-r10', title: 'Introduction to Wireshark', url: 'https://tryhackme.com/room/wireshark101', type: 'lab', source: 'TryHackMe', description: 'Hands-on Wireshark packet capture lab.', free: true, rating: 4.8 },
    ],`;

const linTarget = `      { id: 'lin-r8', title: 'The Linux Command Line (Book)', url: 'https://linuxcommand.org/tlcl.php', type: 'documentation', source: 'LinuxCommand.org', description: 'Free book on mastering the Linux command line', free: true, rating: 4.8 },
    ],`;
const linReplacement = `      { id: 'lin-r8', title: 'The Linux Command Line (Book)', url: 'https://linuxcommand.org/tlcl.php', type: 'documentation', source: 'LinuxCommand.org', description: 'Free book on mastering the Linux command line', free: true, rating: 4.8 },
      { id: 'lin-r9', title: 'Linux Command Library', url: 'https://linuxcommandlibrary.com/', type: 'tool', source: 'CommandLibrary', description: 'Comprehensive database of Linux commands with examples.', free: true, rating: 4.7 },
      { id: 'lin-r10', title: 'Sysmon for Linux Log Analysis', url: 'https://tryhackme.com/room/sysmonforlinux', type: 'lab', source: 'TryHackMe', description: 'Hands-on lab for monitoring Linux processes and events.', free: true, rating: 4.8 },
    ],`;

const pyTarget = `      { id: 'py-r6', title: 'PicoCTF Python Challenges', url: 'https://picoctf.org/', type: 'ctf', source: 'CMU', description: 'CTF challenges requiring Python scripting', free: true, rating: 4.8 },
    ],`;
const pyReplacement = `      { id: 'py-r6', title: 'PicoCTF Python Challenges', url: 'https://picoctf.org/', type: 'ctf', source: 'CMU', description: 'CTF challenges requiring Python scripting', free: true, rating: 4.8 },
      { id: 'py-r7', title: 'Black Hat Python (GitHub Resources)', url: 'https://github.com/EgeBalci/Black-Hat-Python-Book-Code', type: 'github', source: 'GitHub', description: 'Python scripts for offensive security and pentesting.', free: true, rating: 4.7 },
      { id: 'py-r8', title: 'Python Cryptography Docs', url: 'https://cryptography.io/en/latest/', type: 'documentation', source: 'Cryptography.io', description: 'Official documentation for Python cryptography library.', free: true, rating: 4.8 },
    ],`;

const webTarget = `      { id: 'web-r8', title: 'PayloadsAllTheThings', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings', type: 'github', source: 'GitHub', description: 'Comprehensive payload cheatsheets for web testing', free: true, rating: 5.0 },
    ],`;
const webReplacement = `      { id: 'web-r8', title: 'PayloadsAllTheThings', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings', type: 'github', source: 'GitHub', description: 'Comprehensive payload cheatsheets for web testing', free: true, rating: 5.0 },
      { id: 'web-r9', title: 'OWASP Top 10 API Security Risks', url: 'https://owasp.org/www-project-api-security/', type: 'documentation', source: 'OWASP', description: 'The most critical security risks for web APIs.', free: true, rating: 4.8 },
      { id: 'web-r10', title: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/', type: 'documentation', source: 'OWASP', description: 'Practical security guidelines for developers.', free: true, rating: 4.9 },
    ],`;

content = content.replace(netTarget, netReplacement);
content = content.replace(linTarget, linReplacement);
content = content.replace(pyTarget, pyReplacement);
content = content.replace(webTarget, webReplacement);

// 2. Read new programming modules from new_modules.json
const jsonPath = path.join(__dirname, 'new_modules.json');
const newModulesRaw = fs.readFileSync(jsonPath, 'utf8').trim();

// Extract array contents
if (!newModulesRaw.startsWith('[') || !newModulesRaw.endsWith(']')) {
  console.error("new_modules.json is not a valid JSON array!");
  process.exit(1);
}
const arrayContent = newModulesRaw.substring(1, newModulesRaw.length - 1);

// Find the last index of the end pattern
const lastIndex = content.lastIndexOf('];');
if (lastIndex === -1) {
  console.error("Could not find the closing ]; in modules.ts!");
  process.exit(1);
}

const updatedContent = content.substring(0, lastIndex) + ',\n' + arrayContent + '\n];';

fs.writeFileSync(modulesFilePath, updatedContent, 'utf8');
console.log("modules.ts updated successfully with new programming modules and resources!");
