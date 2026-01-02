document.addEventListener('DOMContentLoaded', function() {
    // Add loading class to body
    document.body.classList.add('solar-system-loading');
    
    // Skill data with enhanced information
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
    const skillPopup = document.getElementById('skillPopup');
    const closePopup = document.querySelector('.close-popup');
    const popupTitle = document.getElementById('skillPopupTitle');
    const popupIcon = document.getElementById('skillPopupIcon');
    const popupLevel = document.getElementById('skillPopupLevel');
    const popupExp = document.getElementById('skillPopupExp');
    const popupDesc = document.getElementById('skillPopupDesc');
    const popupProjects = document.getElementById('skillPopupProjects');
    const popupTools = document.getElementById('skillPopupTools');
    
    // Initialize the solar system
    function initSolarSystem() {
        // Set up planets
        const planets = document.querySelectorAll('.planet');
        
        // Set colors and initialize tooltips
        planets.forEach(planet => {
            const skillName = planet.getAttribute('data-skill');
            const skill = skills[skillName];
            
            if (skill) {
                const core = planet.querySelector('.planet-core');
                if (core) {
                    core.style.backgroundColor = skill.color;
                    core.style.boxShadow = `0 0 15px ${skill.color}`;
                }
                
                // Initialize with a slight delay for better visual effect
                setTimeout(() => {
                    initPlanetPositions();
                    animatePlanets();
                    document.body.classList.remove('solar-system-loading');
                    
                    // Add subtle parallax effect on mouse move
                    document.addEventListener('mousemove', (e) => {
                        const x = (window.innerWidth / 2 - e.pageX) / 50;
                        const y = (window.innerHeight / 2 - e.pageY) / 50;
                        document.querySelector('.solar-system').style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
                    });
                }, 300);

                // Enhanced hover effects with GSAP for smoother animations
                planet.addEventListener('mouseenter', () => {
                    gsap.to(planet, {
                        scale: 1.3,
                        duration: 0.3,
                        ease: 'power2.out',
                        zIndex: 10,
                        boxShadow: '0 0 25px rgba(255, 255, 255, 0.8)'
                    });
                    
                    // Add subtle pulse effect to the planet core
                    gsap.to(planet.querySelector('.planet-core'), {
                        scale: 1.2,
                        duration: 0.5,
                        yoyo: true,
                        repeat: -1,
                        ease: 'sine.inOut'
                    });
                });

                planet.addEventListener('mouseleave', () => {
                    gsap.to(planet, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'power2.in',
                        zIndex: 1,
                        boxShadow: 'none'
                    });
                    
                    // Kill the pulse animation
                    gsap.killTweensOf(planet.querySelector('.planet-core'));
                    gsap.to(planet.querySelector('.planet-core'), {
                        scale: 1,
                        duration: 0.3
                    });
                });
                
                // Add click effect
                planet.addEventListener('click', () => {
                    const skillName = planet.getAttribute('data-skill');
                    showSkillDetails(skillName);
                    
                    // Add click animation
                    gsap.to(planet, {
                        scale: 1.1,
                        duration: 0.1,
                        yoyo: true,
                        repeat: 1
                    });
                });
            }
        });
        
        // Close popup when clicking outside
        skillPopup.addEventListener('click', (e) => {
            if (e.target === skillPopup) {
                hideSkillPopup();
            }
        });
        
        // Close popup with escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                hideSkillPopup();
            }
        });
        
        // Close button
        closePopup.addEventListener('click', hideSkillPopup);
    }
    
    // Enhanced modal with animations
    function showSkillDetails(skillName) {
        const skill = skills[skillName];
        if (!skill) return;
        
        // Update modal content with animations
        gsap.to(skillPopup, {
            opacity: 1,
            display: 'flex',
            duration: 0.3,
            onStart: () => {
                // Update content
                popupTitle.textContent = skillName;
                popupIcon.innerHTML = `<i class="fas fa-${skill.icon}"></i>`;
                popupLevel.textContent = `${skill.level} Level`;
                popupExp.textContent = `Experience: ${skill.experience}`;
                popupDesc.textContent = skill.description;
                popupProjects.textContent = skill.projects;
                
                // Update tools with staggered animation
                const tools = skill.tools.split(', ');
                popupTools.innerHTML = tools.map((tool, i) => 
                    `<span style="opacity: 0; transform: translateY(10px);">${tool}</span>`
                ).join('');
                
                // Animate tools in
                gsap.to(popupTools.querySelectorAll('span'), {
                    opacity: 1,
                    y: 0,
                    duration: 0.3,
                    stagger: 0.05,
                    ease: 'back.out(1.7)',
                    delay: 0.3
                });
                
                // Animate modal content
                gsap.fromTo(skillPopup.querySelector('.modal-content'),
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.2)' }
                );
                
                // Prevent body scroll
                document.body.style.overflow = 'hidden';
            }
        });
    }
    
    // Hide skill popup
    function hideSkillPopup() {
        gsap.to(skillPopup, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                skillPopup.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        setTimeout(() => {
            skillPopup.style.display = 'none';
        }, 300);
    }
    
    // Start the animation loop
    function animate() {
        const orbits = document.querySelectorAll('.orbit');
        let time = Date.now() * 0.001;
        
        orbits.forEach((orbit, index) => {
            const speed = (index + 1) * 0.1;
            orbit.style.transform = `rotate(${time * speed * 20}deg)`;
        });
        
        requestAnimationFrame(animate);
    }
    
    // Initialize everything
    function init() {
        initSolarSystem();
        animate();
        
        // Set initial planet positions
        const planets = document.querySelectorAll('.planet');
        planets.forEach((planet, index) => {
            planet.style.transition = `transform 0.3s ease, box-shadow 0.3s ease`;
        });
    }
    
    // Start the application
    init();
});
