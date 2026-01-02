// Wait for DOM and all resources to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const terminal = document.getElementById('terminal');
    if (!terminal) return;
    
    // Clear any existing content
    terminal.innerHTML = '';
    
    // Terminal content with realistic command sequences
    const terminalContent = [
        // Initial connection
        { text: "Connecting to secure terminal...", delay: 500, class: 'system' },
        { text: "Secure connection established. Welcome back, ashbeel.", delay: 800, class: 'system success' },
        { text: "Last login: Thu Dec 19 13:45:23 2025 from 192.168.1.100\n\n", delay: 300, class: 'system' },
        
        // System status
        { text: "ashbeel@cybersec:~$ uptime", delay: 500 },
        { text: " 13:47:12 up 2 days,  4:32,  1 user,  load average: 0.08, 0.03, 0.01", delay: 800, class: 'output' },
        
        // Current directory
        { text: "ashbeel@cybersec:~$ pwd", delay: 500 },
        { text: "/home/ashbeel", delay: 300, class: 'output' },
        
        // List files with colors and permissions
        { text: "ashbeel@cybersec:~$ ls -l --color=auto", delay: 500 },
        { text: "total 32\n" +
                "drwxr-xr-x 2 ashbeel users  4096 Dec 18 09:20 \x1b[1;34mDocuments\x1b[0m\n" +
                "drwxr-xr-x 3 ashbeel users  4096 Dec 17 14:15 \x1b[1;34mProjects\x1b[0m\n" +
                "-rw-r--r-- 1 ashbeel users  1024 Dec 16 11:30 \x1b[1;32mresume.pdf\x1b[0m\n" +
                "-rw-r--r-- 1 ashbeel users   512 Dec 15 10:20 \x1b[1;36mcontact.txt\x1b[0m\n" +
                "-rwxr-xr-x 1 ashbeel users  2048 Dec 14 09:10 \x1b[1;35msetup.sh\x1b[0m*\n" +
                "-rw------- 1 ashbeel users 10240 Dec 13 16:45 \x1b[1;31msecrets.txt.gpg\x1b[0m",
          delay: 1000,
          class: 'output',
          processAnsi: true },
        
        // View a file
        { text: "ashbeel@cybersec:~$ cat about.txt", delay: 800 },
        { text: "\n" +
                "# Ashbeel - Cybersecurity Specialist\n\n" +
                "## About Me\n" +
                "- 🛡️  Penetration Tester and Security Researcher\n" +
                "- 🔍 Specializing in Web App Security and Network Security\n" +
                "- 🐍 Python & Bash Scripting Enthusiast\n" +
                "- 🏆 CTF Player | OSCP | eJPT | eWPT\n\n" +
                "## Current Focus\n" +
                "- 🔒 Red Team Operations\n" +
                "- 🌐 Web Application Security\n" +
                "- 🤖 Automating Security Tasks\n\n" +
                "## Contact\n" +
                "- 📧 ashbeel@cybersec.io\n" +
                "- 💼 linkedin.com/in/ashbeel\n" +
                "- 🐙 github.com/ashbeel\n",
          delay: 1200,
          class: 'output' },
        
        // Check network connections
        { text: "ashbeel@cybersec:~$ netstat -tuln | grep -E 'Proto|LISTEN'", delay: 800 },
        { text: "Proto Recv-Q Send-Q Local Address           Foreign Address         State\n" +
                "tcp        0      0 127.0.0.1:631           0.0.0.0:*               LISTEN\n" +
                "tcp6       0      0 ::1:631                  :::*                    LISTEN\n" +
                "tcp6       0      0 :::80                    :::*                    LISTEN\n" +
                "tcp6       0      0 :::22                    :::*                    LISTEN",
          delay: 1000,
          class: 'output' },
        
        // Final prompt with blinking cursor
        { text: "ashbeel@cybersec:~$ ", delay: 800, class: 'prompt', blink: true }
    ];
    
    // Function to process ANSI color codes
    function processAnsiCodes(text) {
        const ansiRegex = /\x1b\[([0-9;]*)m/g;
        const parts = [];
        let lastIndex = 0;
        let match;
        
        while ((match = ansiRegex.exec(text)) !== null) {
            // Add text before the ANSI code
            if (match.index > lastIndex) {
                parts.push(document.createTextNode(text.substring(lastIndex, match.index)));
            }
            
            // Process ANSI code
            const codes = match[1].split(';');
            const span = document.createElement('span');
            
            for (const code of codes) {
                const num = parseInt(code, 10);
                switch(num) {
                    case 0: break; // Reset
                    case 1: span.classList.add('ansi-bold'); break;
                    case 4: span.classList.add('ansi-underline'); break;
                    case 30: span.classList.add('ansi-black'); break;
                    case 31: span.classList.add('ansi-red'); break;
                    case 32: span.classList.add('ansi-green'); break;
                    case 33: span.classList.add('ansi-yellow'); break;
                    case 34: span.classList.add('ansi-blue'); break;
                    case 35: span.classList.add('ansi-magenta'); break;
                    case 36: span.classList.add('ansi-cyan'); break;
                    case 37: span.classList.add('ansi-white'); break;
                    case 90: span.classList.add('ansi-bright-black'); break;
                    case 91: span.classList.add('ansi-bright-red'); break;
                    case 92: span.classList.add('ansi-bright-green'); break;
                    case 93: span.classList.add('ansi-bright-yellow'); break;
                    case 94: span.classList.add('ansi-bright-blue'); break;
                    case 95: span.classList.add('ansi-bright-magenta'); break;
                    case 96: span.classList.add('ansi-bright-cyan'); break;
                    case 97: span.classList.add('ansi-bright-white'); break;
                }
            }
            
            // Find the end of the current ANSI sequence
            const nextIndex = text.indexOf('\x1b[0m', ansiRegex.lastIndex);
            const content = nextIndex !== -1 ? 
                text.substring(ansiRegex.lastIndex, nextIndex) : 
                text.substring(ansiRegex.lastIndex);
                
            span.textContent = content;
            parts.push(span);
            
            // Skip past the closing ANSI code
            if (nextIndex !== -1) {
                lastIndex = nextIndex + 4; // Length of '\x1b[0m' is 4
                ansiRegex.lastIndex = lastIndex;
            } else {
                lastIndex = text.length;
                break;
            }
        }
        
        // Add any remaining text
        if (lastIndex < text.length) {
            parts.push(document.createTextNode(text.substring(lastIndex)));
        }
        
        return parts;
    }
    
    // Function to type text with a typing effect and ANSI support
    async function typeText(element, text, speed = 20, processAnsi = false) {
        return new Promise(resolve => {
            let i = 0;
            let currentContent = '';
            const typeChar = () => {
                if (i < text.length) {
                    currentContent += text.charAt(i);
                    
                    if (processAnsi) {
                        // Clear and reprocess for ANSI codes
                        element.innerHTML = '';
                        const parts = processAnsiCodes(currentContent);
                        parts.forEach(part => element.appendChild(part));
                    } else {
                        element.textContent = currentContent;
                    }
                    
                    i++;
                    // Randomize speed slightly for more natural typing
                    const delay = speed + (Math.random() * 10 - 5);
                    setTimeout(typeChar, delay);
                } else {
                    resolve();
                }
            };
            typeChar();
        });
    }
    
    // Function to add blinking cursor
    function addBlinkingCursor(element) {
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        cursor.textContent = '█';
        cursor.style.animation = 'blink 1s step-end infinite';
        element.appendChild(cursor);
    }
    
    // Add CSS for terminal styling
    const style = document.createElement('style');
    style.textContent = `
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        .cursor {
            display: inline-block;
            width: 8px;
            height: 16px;
            background: #4ade80;
            vertical-align: middle;
            margin-left: 2px;
            animation: blink 1s step-end infinite;
        }
        .prompt {
            color: #4ade80;
            font-weight: bold;
            margin: 10px 0;
            display: block;
        }
        .output {
            color: #e0e0e0;
            margin: 2px 0 15px 0;
            white-space: pre-wrap;
            word-break: break-word;
            line-height: 1.5;
            font-family: 'Fira Code', monospace;
        }
        .system {
            color: #60a5fa;
            margin: 5px 0;
            font-style: italic;
        }
        .system.success {
            color: #4ade80;
        }
        .system.error {
            color: #f87171;
        }
        /* ANSI color codes */
        .ansi-bold { font-weight: bold; }
        .ansi-underline { text-decoration: underline; }
        .ansi-black { color: #000000; }
        .ansi-red { color: #ff0000; }
        .ansi-green { color: #00ff00; }
        .ansi-yellow { color: #ffff00; }
        .ansi-blue { color: #0000ff; }
        .ansi-magenta { color: #ff00ff; }
        .ansi-cyan { color: #00ffff; }
        .ansi-white { color: #ffffff; }
        .ansi-bright-black { color: #808080; }
        .ansi-bright-red { color: #ff6666; }
        .ansi-bright-green { color: #66ff66; }
        .ansi-bright-yellow { color: #ffff66; }
        .ansi-bright-blue { color: #6666ff; }
        .ansi-bright-magenta { color: #ff66ff; }
        .ansi-bright-cyan { color: #66ffff; }
        .ansi-bright-white { color: #ffffff; }
    `;
    document.head.appendChild(style);
    
    // Display terminal content with animations
    async function displayTerminal() {
        for (const item of terminalContent) {
            const line = document.createElement('div');
            line.className = `terminal-line ${item.class || ''}`;
            terminal.appendChild(line);
            
            // Random delay to simulate thinking/processing
            const delay = item.delay + (Math.random() * 300);
            await new Promise(resolve => setTimeout(resolve, delay));
            
            // Type the text with optional ANSI processing
            await typeText(line, item.text, 20, item.processAnsi);
            
            // Add blinking cursor for prompt lines
            if (item.blink) {
                addBlinkingCursor(line);
            }
            
            // Auto-scroll to bottom with smooth behavior
            terminal.scrollTo({
                top: terminal.scrollHeight,
                behavior: 'smooth'
            });
        }
    }
    
    // Start the terminal animation
    displayTerminal();
    let commandHistory = [];
    let historyIndex = -1;
    let currentCommand = '';
    let isProcessing = false;

    // Available commands with descriptions and outputs
    const commands = {
        'help': {
            desc: 'Show available commands',
            execute: () => `Available commands:\n${Object.entries(commands).map(([cmd, {desc}]) => `  ${cmd.padEnd(15)} ${desc}`).join('\n')}`
        },
        'whoami': {
            desc: 'Display current user',
            execute: () => 'ethical_hacker'
        },
        'ls': {
            desc: 'List directory contents',
            execute: () => 'projects  skills.txt  contact.md  about_me.txt  resume.pdf'
        },
        'cat': {
            desc: 'Display file contents',
            execute: (args) => {
                const files = {
                    'about_me.txt': 'Cybersecurity Professional | Ethical Hacker\n\nI specialize in identifying vulnerabilities and securing systems.\nCertified in OSCP, CEH, and CISSP.\nPassionate about red teaming and penetration testing.',
                    'skills.txt': '• Penetration Testing\n• Web App Security\n• Network Security\n• Python Scripting\n• Digital Forensics\n• Incident Response\n• Security Auditing',
                    'contact.md': 'Email: contact@example.com\nLinkedIn: linkedin.com/in/ashbeel\nGitHub: github.com/ashbeel',
                    'resume.pdf': 'Download my resume from: example.com/resume.pdf',
                    '': 'Please specify a file. Usage: cat <filename>'
                };
                return files[args[0] || ''] || `cat: ${args[0]}: No such file or directory`;
            }
        },
        'clear': {
            desc: 'Clear terminal screen',
            execute: () => { terminal.innerHTML = ''; return ''; }
        },
        'neofetch': {
            desc: 'Display system information',
            execute: () => `
                ashbeel@cybersec ~
                ------------------------
                OS: Kali Linux 2023.3
                Host: VirtualBox 7.0
                Kernel: 6.1.0-kali5
                Uptime: 2 days, 4 hours
                Shell: zsh 5.9
                CPU: Intel i7-11800H (16) @ 4.600GHz
                Memory: 16GB / 32GB
            `.split('\n').map(l => l.trim()).join('\n')
        },
        'scan': {
            desc: 'Run a network scan',
            execute: () => `
            Starting Nmap 7.93 ( https://nmap.org )
            Nmap scan report for example.com (192.168.1.1)
            Host is up (0.045s latency).
            
            PORT     STATE    SERVICE     VERSION
            22/tcp   open     ssh         OpenSSH 8.9p1
            80/tcp   open     http        Apache httpd 2.4.57
            443/tcp  open     ssl/http    Apache httpd 2.4.57
            3306/tcp filtered mysql
            
            Nmap done: 1 IP address (1 host up) scanned in 2.45 seconds
            `
        },
        'sudo': {
            desc: 'Execute a command as superuser',
            execute: () => 'Permission denied: User not in sudoers file.'
        },
        'echo': {
            desc: 'Display a message',
            execute: (args) => args.join(' ')
        },
        'date': {
            desc: 'Show current date and time',
            execute: () => new Date().toLocaleString()
        },
        'uname': {
            desc: 'Show system information',
            execute: (args) => args.includes('-a') 
                ? 'Linux kali 6.1.0-kali5-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.12-1kali2 (2023-02-23) x86_64 GNU/Linux'
                : 'Linux'
        },
        'history': {
            desc: 'Show command history',
            execute: () => commandHistory.length > 0 
                ? commandHistory.map((cmd, i) => `  ${i + 1}  ${cmd}`).join('\n')
                : 'No commands in history.'
        }
    };

    // Add tab completion for commands
    function tabComplete(input) {
        if (!input) return '';
        const matches = Object.keys(commands).filter(cmd => cmd.startsWith(input));
        return matches.length === 1 ? matches[0] : input;
    }

    // Process command input
    async function processCommand(cmd) {
        if (isProcessing) return;
        isProcessing = true;
        
        const args = cmd.trim().split(/\s+/);
        const command = args.shift().toLowerCase();
        
        // Add to command history if not empty and not the same as last command
        if (cmd && commandHistory[commandHistory.length - 1] !== cmd) {
            commandHistory.push(cmd);
            historyIndex = commandHistory.length;
        }

        // Display the command in the terminal
        const prompt = document.createElement('div');
        prompt.className = 'terminal-line';
        prompt.innerHTML = `
            <span class="user">visitor@ashbeel</span>
            <span class="at">:</span>
            <span class="path">~</span>
            <span class="prompt">$</span>
            <span class="command">${cmd}</span>
        `;
        terminal.appendChild(prompt);

        // Process the command
        let output = '';
        if (commands[command]) {
            try {
                const result = commands[command].execute(args);
                output = typeof result === 'function' ? await result() : result;
            } catch (e) {
                output = `${command}: error executing command`;
                console.error(e);
            }
        } else if (command) {
            output = `${command}: command not found. Type 'help' for available commands.`;
        }

        // Display command output if any
        if (output) {
            const outputElement = document.createElement('div');
            outputElement.className = 'output';
            outputElement.textContent = output;
            terminal.appendChild(outputElement);
        }

        // Add new prompt
        addNewPrompt();
        isProcessing = false;
        terminal.scrollTop = terminal.scrollHeight;
    }

    // Add new command prompt
    function addNewPrompt() {
        const prompt = document.createElement('div');
        prompt.className = 'terminal-line';
        prompt.innerHTML = `
            <span class="user">visitor@ashbeel</span>
            <span class="at">:</span>
            <span class="path">~</span>
            <span class="prompt">$</span>
            <span class="input" contenteditable="true"></span>
            <span class="cursor">█</span>
        `;
        terminal.appendChild(prompt);
        
        const input = prompt.querySelector('.input');
        input.focus();
        
        // Handle input events
        input.addEventListener('keydown', handleKeyDown);
        input.addEventListener('input', handleInput);
        
        // Auto-resize input
        function handleInput() {
            currentCommand = input.textContent;
            // Create a temporary span to measure text width
            const temp = document.createElement('span');
            temp.style.visibility = 'hidden';
            temp.style.whiteSpace = 'pre';
            temp.textContent = currentCommand;
            document.body.appendChild(temp);
            
            // Set input width to match text width
            input.style.width = `${temp.offsetWidth}px`;
            document.body.removeChild(temp);
            
            // Auto-scroll to bottom
            terminal.scrollTop = terminal.scrollHeight;
        }
        
        // Handle special keys
        function handleKeyDown(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const cmd = input.textContent.trim();
                input.contentEditable = false;
                input.removeEventListener('keydown', handleKeyDown);
                processCommand(cmd);
            } 
            else if (e.key === 'Tab') {
                e.preventDefault();
                const completed = tabComplete(currentCommand);
                input.textContent = completed;
                currentCommand = completed;
                // Trigger input event to update width
                const event = new Event('input');
                input.dispatchEvent(event);
            }
            else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (historyIndex > 0) {
                    historyIndex--;
                    input.textContent = commandHistory[historyIndex];
                    currentCommand = input.textContent;
                    // Move cursor to end
                    const range = document.createRange();
                    const sel = window.getSelection();
                    range.selectNodeContents(input);
                    range.collapse(false);
                    sel.removeAllRanges();
                    sel.addRange(range);
                }
            }
            else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (historyIndex < commandHistory.length - 1) {
                    historyIndex++;
                    input.textContent = commandHistory[historyIndex];
                    currentCommand = input.textContent;
                } else if (historyIndex === commandHistory.length - 1) {
                    historyIndex++;
                    input.textContent = '';
                    currentCommand = '';
                }
            }
        }
    }

    // Initial setup
    function initTerminal() {
        // Clear terminal
        terminal.innerHTML = '';
        
        // Add welcome message
        const welcome = document.createElement('div');
        welcome.className = 'output';
        welcome.innerHTML = `
            Welcome to Ashbeel's Cybersecurity Terminal
            Type 'help' to see available commands
            -----------------------------------------
        `;
        terminal.appendChild(welcome);
        
        // Add initial prompt
        addNewPrompt();
        
        // Focus the terminal
        terminal.focus();
    }

    // Initialize the terminal
    function startTerminal() {
        // Check if terminal element exists
        if (!terminal) {
            console.error('Terminal element not found');
            return;
        }
        
        // Clear any existing content
        terminal.innerHTML = '';
        
        // Add welcome message
        const welcome = document.createElement('div');
        welcome.className = 'output';
        welcome.innerHTML = `
            Welcome to Ashbeel's Cybersecurity Terminal
            Type 'help' to see available commands
            -----------------------------------------
        `;
        terminal.appendChild(welcome);
        
        // Add initial prompt
        addNewPrompt();
        
        // Focus the terminal
        terminal.focus();
        
        // Make terminal focusable
        terminal.setAttribute('tabindex', '0');
    }
    
    // Start the terminal
    startTerminal();
    
    // Handle terminal click to focus
    terminal.addEventListener('click', (e) => {
        const input = terminal.querySelector('.input:last-of-type');
        if (input) {
            input.focus();
            // Move cursor to end of input
            const range = document.createRange();
            const sel = window.getSelection();
            range.selectNodeContents(input);
            range.collapse(false);
            sel.removeAllRanges();
            sel.addRange(range);
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (terminal) {
            terminal.scrollTop = terminal.scrollHeight;
        }
    });
    
    // Handle virtual keyboard on mobile
    if ('virtualKeyboard' in navigator) {
        navigator.virtualKeyboard.overlaysContent = true;
    }
});
