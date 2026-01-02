document.addEventListener('DOMContentLoaded', function() {
    // Skill data with detailed information
    const skills = {
        'Web Security': {
            icon: 'shield-alt',
            level: 'Advanced',
            experience: '4+ years',
            description: 'Expert in securing web applications, identifying vulnerabilities, and implementing security best practices.',
            projects: 'Security audits, vulnerability assessments, secure coding practices',
            tools: 'OWASP ZAP, Burp Suite, Nmap, Metasploit',
            color: '#00ff9d'
        },
        'Pen Testing': {
            icon: 'bug',
            level: 'Advanced',
            experience: '3+ years',
            description: 'Skilled in penetration testing methodologies and tools to identify and exploit security vulnerabilities.',
            projects: 'Vulnerability assessments, security audits, red team exercises',
            tools: 'Kali Linux, Metasploit, Burp Suite, Nmap',
            color: '#ff2d75'
        },
        'Linux': {
            icon: 'linux',
            level: 'Expert',
            experience: '6+ years',
            description: 'Proficient in Linux system administration, security hardening, and command-line tools.',
            projects: 'Server administration, security hardening, automation',
            tools: 'Bash, SSH, iptables, SELinux',
            color: '#fcc624'
        },
        'JavaScript': {
            icon: 'js',
            level: 'Advanced',
            experience: '5+ years',
            description: 'Advanced knowledge of JavaScript for both frontend and backend development.',
            projects: 'Web applications, browser extensions, APIs',
            tools: 'Node.js, React, Express, Webpack',
            color: '#f0db4f'
        },
        'Python': {
            icon: 'python',
            level: 'Advanced',
            experience: '5+ years',
            description: 'Extensive experience in Python for automation, scripting, and security tools development.',
            projects: 'Security tools, automation scripts, web scraping',
            tools: 'Flask, Requests, BeautifulSoup, Scapy',
            color: '#3776ab'
        },
        'Node.js': {
            icon: 'node-js',
            level: 'Advanced',
            experience: '4+ years',
            description: 'Proficient in building scalable server-side applications using Node.js.',
            projects: 'REST APIs, real-time applications, microservices',
            tools: 'Express, Socket.io, MongoDB, JWT',
            color: '#68a063'
        },
        'Docker': {
            icon: 'docker',
            level: 'Intermediate',
            experience: '3+ years',
            description: 'Containerization and orchestration using Docker for development and deployment.',
            projects: 'Containerized applications, CI/CD pipelines',
            tools: 'Docker Compose, Kubernetes, Docker Swarm',
            color: '#2496ed'
        },
        'Git': {
            icon: 'code-branch',
            level: 'Advanced',
            experience: '5+ years',
            description: 'Version control and collaborative development using Git and GitHub/GitLab.',
            projects: 'All coding projects, team collaboration',
            tools: 'GitHub, GitLab, Git CLI, Git Flow',
            color: '#f34f29'
        },
        'AWS': {
            icon: 'aws',
            level: 'Intermediate',
            experience: '3+ years',
            description: 'Cloud infrastructure management and security on Amazon Web Services.',
            projects: 'Cloud deployments, serverless applications',
            tools: 'EC2, S3, Lambda, IAM, CloudFormation',
            color: '#ff9900'
        }
    };

    // DOM Elements
    const solarSystem = document.querySelector('.solar-system');
    const skillDashboard = document.querySelector('.skill-dashboard');
    const skillTitle = document.querySelector('.skill-title');
    const skillLevel = document.querySelector('.skill-level');
    const skillDescription = document.querySelector('.skill-description');
    const skillIcon = document.querySelector('.skill-icon i');
    const experienceEl = document.querySelector('.experience');
    const projectsEl = document.querySelector('.projects');
    const toolsEl = document.querySelector('.tools');
    const skillsGrid = document.getElementById('skillsGrid');
    const toggleOrbitsBtn = document.getElementById('toggle-orbits');
    const toggleRotationBtn = document.getElementById('toggle-rotation');
    
    let isRotationPaused = false;
    let activeSkill = null;

    // Initialize the solar system
    function initSolarSystem() {
        // Add animation for the sun
        const sun = document.querySelector('.sun');
        if (sun) {
            sun.style.animation = 'pulse 3s infinite alternate';
        }

        // Initialize planets with data attributes
        document.querySelectorAll('.planet').forEach(planet => {
            const skillName = planet.getAttribute('data-skill');
            const skill = skills[skillName];
            if (skill) {
                const icon = document.createElement('i');
                icon.className = `fab fa-${skill.icon}`;
                planet.querySelector('.planet-core').appendChild(icon);
                planet.style.setProperty('--planet-color', skill.color || '#00a1ff');
            }
        });
    }

    // Update skill details in the dashboard
    function updateSkillDetails(skillName) {
        const skill = skills[skillName];
        if (!skill) return;

        // Update main skill info
        skillTitle.textContent = skillName;
        skillLevel.textContent = `${skill.level} • ${skill.experience}`;
        skillDescription.textContent = skill.description;
        
        // Update icon with animation
        skillIcon.className = '';
        setTimeout(() => {
            skillIcon.className = `fab fa-${skill.icon}`;
            skillIcon.style.color = skill.color || '#00a1ff';
        }, 150);
        
        // Update details
        experienceEl.textContent = skill.experience;
        projectsEl.textContent = skill.projects;
        toolsEl.textContent = skill.tools;
        
        // Highlight active planet
        if (activeSkill) {
            document.querySelectorAll('.planet').forEach(p => {
                p.classList.remove('active');
            });
            document.querySelectorAll('.skill-item').forEach(item => {
                item.classList.remove('active');
            });
        }
        
        const activePlanet = document.querySelector(`.planet[data-skill="${skillName}"]`);
        const activeGridItem = document.querySelector(`.skill-item[data-skill="${skillName}"]`);
        
        if (activePlanet) activePlanet.classList.add('active');
        if (activeGridItem) activeGridItem.classList.add('active');
        
        activeSkill = skillName;
    }

    // Create skills grid
    function createSkillsGrid() {
        skillsGrid.innerHTML = '';
        
        Object.entries(skills).forEach(([name, skill]) => {
            const skillItem = document.createElement('div');
            skillItem.className = 'skill-item';
            skillItem.setAttribute('data-skill', name);
            skillItem.innerHTML = `
                <i class="fab fa-${skill.icon}"></i>
                <span>${name}</span>
            `;
            
            skillItem.addEventListener('click', () => {
                updateSkillDetails(name);
            });
            
            skillsGrid.appendChild(skillItem);
        });
    }

    // Toggle orbit visibility
    function toggleOrbits() {
        solarSystem.classList.toggle('orbits-visible');
        const isVisible = solarSystem.classList.contains('orbits-visible');
        toggleOrbitsBtn.textContent = isVisible ? 'Hide Orbits' : 'Show Orbits';
    }

    // Toggle rotation
    function toggleRotation() {
        isRotationPaused = !isRotationPaused;
        document.querySelectorAll('.orbit').forEach(orbit => {
            orbit.style.animationPlayState = isRotationPaused ? 'paused' : 'running';
        });
        toggleRotationBtn.textContent = isRotationPaused ? 'Resume Rotation' : 'Pause Rotation';
    }

    // Add parallax effect
    function addParallaxEffect() {
        if (window.innerWidth > 768) {
            document.addEventListener('mousemove', (e) => {
                const x = (e.clientX / window.innerWidth - 0.5) * 20;
                const y = (e.clientY / window.innerHeight - 0.5) * 20;
                
                document.querySelectorAll('.orbit').forEach((orbit, index) => {
                    if (isRotationPaused) return;
                    const depth = (index + 1) * 0.5;
                    orbit.style.transform = `translate(-50%, -50%) rotateX(${y * depth}deg) rotateY(${x * depth}deg)`;
                });
                
                const sun = document.querySelector('.sun');
                if (sun) {
                    sun.style.transform = `translate(-50%, -50%) rotateX(${y * 0.5}deg) rotateY(${x * 0.5}deg)`;
                }
            });
        }
    }

    // Initialize event listeners
    function initEventListeners() {
        // Planet click events
        document.querySelectorAll('.planet').forEach(planet => {
            planet.addEventListener('click', (e) => {
                e.stopPropagation();
                const skillName = planet.getAttribute('data-skill');
                updateSkillDetails(skillName);
            });
            
            // Hover effects
            planet.addEventListener('mouseenter', () => {
                if (!planet.classList.contains('active')) {
                    planet.style.transform = 'scale(1.2)';
                }
            });
            
            planet.addEventListener('mouseleave', () => {
                if (!planet.classList.contains('active')) {
                    planet.style.transform = '';
                }
            });
        });
        
        // Control buttons
        toggleOrbitsBtn.addEventListener('click', toggleOrbits);
        toggleRotationBtn.addEventListener('click', toggleRotation);
        
        // Click outside to deselect
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.planet') && !e.target.closest('.skill-item')) {
                document.querySelectorAll('.planet, .skill-item').forEach(el => {
                    el.classList.remove('active');
                });
                activeSkill = null;
            }
        });
    }

    // Initialize everything
    function init() {
        initSolarSystem();
        createSkillsGrid();
        initEventListeners();
        addParallaxEffect();
        
        // Show orbits by default on larger screens
        if (window.innerWidth > 768) {
            solarSystem.classList.add('orbits-visible');
            toggleOrbitsBtn.textContent = 'Hide Orbits';
        }
        
        // Select first skill by default
        updateSkillDetails(Object.keys(skills)[0]);
    }

    // Start the application
    init();
});
