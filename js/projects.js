document.addEventListener('DOMContentLoaded', function() {
    // Enhanced skill descriptions with more details
    const skillsData = {
        "Web Security": {
            icon: "shield-alt",
            description: "Expertise in securing web applications against common vulnerabilities like XSS, CSRF, SQL Injection, and more. Experience with security headers, CORS, and Content Security Policy (CSP).",
            tools: "OWASP Top 10, Burp Suite, OWASP ZAP, Nmap, Metasploit"
        },
        "Pen Testing": {
            icon: "bug",
            description: "Proficient in conducting penetration tests to identify and exploit security vulnerabilities in web applications, networks, and systems.",
            tools: "Kali Linux, Metasploit, Burp Suite, Nmap, Wireshark"
        },
        "Linux": {
            icon: "linux",
            description: "Extensive experience with Linux system administration, shell scripting, and security hardening.",
            tools: "Bash, SSH, Systemd, iptables, SELinux, Docker"
        },
        "JavaScript": {
            icon: "js",
            description: "Advanced knowledge of modern JavaScript (ES6+), including frameworks like React and Node.js.",
            tools: "React, Node.js, Express, Webpack, Babel, Jest"
        },
        "Python": {
            icon: "python",
            description: "Proficient in Python for automation, scripting, and backend development.",
            tools: "Django, Flask, NumPy, Pandas, Scikit-learn"
        },
        "Node.js": {
            icon: "node-js",
            description: "Experience in building scalable server-side applications using Node.js and related technologies.",
            tools: "Express, MongoDB, Mongoose, Socket.io, JWT"
        },
        "React": {
            icon: "react",
            description: "Proficient in building modern, responsive user interfaces with React and related libraries.",
            tools: "Redux, React Router, Styled Components, Material-UI"
        },
        "Docker": {
            icon: "docker",
            description: "Experience with containerization and orchestration using Docker and related tools.",
            tools: "Docker Compose, Docker Swarm, Kubernetes"
        },
        "Git": {
            icon: "git-alt",
            description: "Proficient in version control using Git and collaborative development workflows.",
            tools: "GitHub, GitLab, Bitbucket, Git Flow"
        },
        "AWS": {
            icon: "aws",
            description: "Experience with cloud services and infrastructure management on AWS.",
            tools: "EC2, S3, Lambda, CloudFormation, CloudWatch"
        },
        "Networking": {
            icon: "network-wired",
            description: "Knowledge of network protocols, architecture, and security.",
            tools: "Wireshark, tcpdump, Nmap, Cisco IOS"
        },
        "Kali Linux": {
            icon: "terminal",
            description: "Expertise in using Kali Linux for penetration testing and security assessments.",
            tools: "Metasploit, Nmap, Burp Suite, Wireshark"
        },
        "Forensics": {
            icon: "search",
            description: "Digital forensics and incident response (DFIR) skills for investigating security incidents and analyzing digital evidence.",
            tools: "Autopsy, FTK, Volatility, Wireshark, The Sleuth Kit"
        },
        "Social Engineering": {
            icon: "user-secret",
            description: "Understanding of social engineering techniques and countermeasures, including phishing simulations and security awareness training.",
            tools: "SET (Social-Engineer Toolkit), Gophish, PhishMe, Social-Engineer Framework"
        },
        "Cryptography": {
            icon: "lock",
            description: "Knowledge of cryptographic algorithms, protocols, and their implementation in secure systems.",
            tools: "OpenSSL, GnuPG, AES, RSA, ECC, TLS/SSL, PKI"
        },
        "Reverse Engineering": {
            icon: "code",
            description: "Analyzing and understanding software behavior through reverse engineering techniques.",
            tools: "Ghidra, IDA Pro, x64dbg, OllyDbg, Radare2"
        },
        "Cybersecurity SIEM-EDR-RMF": {
            icon: "shield-alt",
            description: "Experience with Security Information and Event Management (SIEM), Endpoint Detection and Response (EDR), and Risk Management Framework (RMF).",
            tools: "Splunk, ELK Stack, Wazuh, Tanium, Tenable, Nessus"
        },
        "NIST 800-50": {
            icon: "book",
            description: "Knowledge of NIST Special Publication 800-50: Building an Information Technology Security Awareness and Training Program.",
            tools: "Security awareness program development, Training material creation, Phishing simulations"
        }
    };

    // DOM Elements
    const skillElements = document.querySelectorAll('.planet, .mobile-skill-item');
    const skillInfo = document.querySelector('.skill-info');
    const skillIcon = skillInfo.querySelector('.skill-icon i');
    const skillName = skillInfo.querySelector('.skill-name');
    const skillDescription = skillInfo.querySelector('.skill-description');
    const skillTools = skillInfo.querySelector('.skill-tools');
    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-btn';
    closeBtn.innerHTML = '&times;';
    skillInfo.prepend(closeBtn);

    // State
    let isAnimating = true;
    let activeSkill = null;

    // Initialize controls
    function initControls() {
        const controls = document.createElement('div');
        controls.className = 'controls';
        
        const toggleAnimationBtn = document.createElement('button');
        toggleAnimationBtn.className = 'control-btn';
        toggleAnimationBtn.textContent = 'Pause Animation';
        
        toggleAnimationBtn.addEventListener('click', () => {
            isAnimating = !isAnimating;
            document.querySelectorAll('.orbit').forEach(orbit => {
                orbit.style.animationPlayState = isAnimating ? 'running' : 'paused';
            });
            toggleAnimationBtn.textContent = isAnimating ? 'Pause Animation' : 'Resume Animation';
            toggleAnimationBtn.classList.toggle('active', !isAnimating);
        });
        
        controls.appendChild(toggleAnimationBtn);
        document.querySelector('.solar-system').appendChild(controls);
    }

    // Show skill details
    function showSkillDetails(skill, element = null) {
        if (!skillsData[skill]) return;
        
        // Update active state
        if (activeSkill) {
            document.querySelectorAll('.planet, .mobile-skill-item')
                .forEach(el => el.classList.remove('active'));
        }
        
        if (element) {
            element.classList.add('active');
        }
        
        activeSkill = skill;
        
        // Update skill info
        const data = skillsData[skill];
        skillIcon.className = `fas fa-${data.icon}`;
        skillName.textContent = skill;
        skillDescription.textContent = data.description;
        skillTools.textContent = `Tools: ${data.tools}`;
        
        // Show info panel with animation
        skillInfo.classList.add('visible');
        
        // Pause animations while viewing details
        if (isAnimating) {
            document.querySelectorAll('.orbit').forEach(orbit => {
                orbit.style.animationPlayState = 'paused';
            });
        }
    }

    // Close skill details
    function closeSkillDetails() {
        skillInfo.classList.remove('visible');
        document.querySelectorAll('.planet, .mobile-skill-item')
            .forEach(el => el.classList.remove('active'));
        
        // Resume animations if they were running
        if (isAnimating) {
            document.querySelectorAll('.orbit').forEach(orbit => {
                orbit.style.animationPlayState = 'running';
            });
        }
        
        activeSkill = null;
    }

    // Event Listeners
    skillElements.forEach(el => {
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            const skill = el.getAttribute('data-skill');
            showSkillDetails(skill, el);
        });
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSkillDetails();
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.skill-info, .planet, .mobile-skill-item')) {
            closeSkillDetails();
        }
    });

    // Initialize controls
    initControls();

    // Parallax effect for solar system
    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth < 992 || activeSkill) return; // Only on desktop and when not viewing details
        
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        document.querySelectorAll('.orbit').forEach((orbit, index) => {
            const moveX = (x - 0.5) * 20 * (index + 1);
            const moveY = (y - 0.5) * 20 * (index + 1);
            
            // Store current rotation
            const rotation = getComputedStyle(orbit).getPropertyValue('--rotation') || '0deg';
            
            // Apply transform with smooth transition
            orbit.style.transition = 'transform 0.3s ease-out';
            orbit.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px)) rotate(${rotation})`;
            
            // Remove transition after it completes
            setTimeout(() => {
                orbit.style.transition = 'none';
            }, 300);
        });
    });
    
    // Initialize rotation variables for orbits
    document.querySelectorAll('.orbit').forEach(orbit => {
        orbit.style.setProperty('--rotation', '0deg');
    });
    
    // Update rotation for smooth animation
    function updateRotations() {
        if (isAnimating) {
            document.querySelectorAll('.orbit').forEach(orbit => {
                const currentRotation = parseFloat(orbit.style.getPropertyValue('--rotation') || '0');
                const speed = orbit.classList.contains('orbit-1') ? 0.2 : 
                             orbit.classList.contains('orbit-2') ? -0.15 : 0.1;
                const newRotation = (currentRotation + speed) % 360;
                orbit.style.setProperty('--rotation', `${newRotation}deg`);
                
                // Only update transform if not being moved by mouse
                if (!orbit.style.transition.includes('transform')) {
                    const currentTransform = window.getComputedStyle(orbit).transform;
                    const matrix = new DOMMatrixReadOnly(currentTransform);
                    const currentX = matrix.m41;
                    const currentY = matrix.m42;
                    orbit.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${newRotation}deg)`;
                }
            });
        }
        requestAnimationFrame(updateRotations);
    }
    
    // Start the animation loop
    updateRotations();

    // Initialize with default state
    skillInfo.classList.remove('visible');

    // Add animation class after page load
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Add animation delay to planets
        document.querySelectorAll('.planet').forEach((planet, index) => {
            planet.style.animationDelay = `${index * 0.1}s`;
        });
    });
}); // Closing the DOMContentLoaded event listener