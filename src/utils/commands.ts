import type { Command, CommandContext } from './types';

const commands: Record<string, Command> = {
    help: {
        description: 'List all available commands',
        action: (_args: string[], _context: CommandContext) => {
            return `
Available commands:
  help      - List all available commands
  clear     - Clear terminal output
  about     - Display information about me
  projects  - View my projects
  theme     - Change terminal theme
  contact   - Contact details
      `;
        },
    },
    clear: {
        description: 'Clear terminal output',
        action: (_args: string[], _context: CommandContext) => '',
    },
    about: {
        description: 'About me',
        action: (_args: string[], _context: CommandContext) => {
            return `
Hi, I'm Rohan M.
I'm a college student with a strong interest in cybersecurity, networking, and system security.
I have experience in networking, Linux, CTF challenges, and reverse engineering.
Skills: C, Java, SQL, ReactJS, Linux, Burp Suite, Wireshark.
      `;
        },
    },
    projects: {
        description: 'View my projects',
        action: (_args: string[], _context: CommandContext) => {
            return `
My Projects:
1. Hospital Management System
   - Unified platform for hospitals, doctors, and clinics.
   - Tech Stack: React.js, Spring Boot, MongoDB.

2. PII Detection and Masking
   - System to detect and mask sensitive information like Aadhaar.
   - Tech Stack: Flask, MongoDB, React.js.
      `;
        },
    },
    contact: {
        description: 'Contact details',
        action: (_args: string[], _context: CommandContext) => {
            return `
Email: rohan91204@gmail.com
Phone: 9080302857
GitHub: github.com/RohanM (Check resume for exact link)
LinkedIn: linkedin.com/in/RohanM (Check resume for exact link)
      `;
        },
    },
    theme: {
        description: 'Change terminal theme',
        usage: 'theme [dark|matrix|hacker|dracula]',
        action: (args: string[], { setTheme }: CommandContext) => {
            const theme = args[0];
            const validThemes = ['dark', 'matrix', 'hacker', 'dracula'];

            if (!theme) {
                return `Usage: theme [${validThemes.join('|')}]`;
            }

            if (validThemes.includes(theme)) {
                setTheme(theme);
                return `Theme set to ${theme}`;
            }

            return `Invalid theme. Available themes: ${validThemes.join(', ')}`;
        },
    },
};

export default commands;
