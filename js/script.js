/* ==========================================================================
   Rhea Mae Uyangurin — Static Developer Portfolio (Vanilla JavaScript)
   Handles: Theme Toggle, Sidebar & Mobile Nav, Scroll Reveals,
            Project Details Modal, Interactive Skills + Filter + Modal,
            Certificates Preview Modal, Scroll Indicator, and Contact Form.
   ========================================================================== */

(function () {
    'use strict';

    // ----------------------------------------------------------------------
    // Portfolio Data (Edit these arrays to update projects, skills, or certs)
    // ----------------------------------------------------------------------

    var SITE = {
        recipientEmail: 'rheamaeuyangurin@gmail.com',
        submissionMode: 'mailto', // 'mailto' | 'endpoint'
        endpointUrl: '', // e.g. 'https://formspree.io/f/your-id'
    };

    var PROJECTS = [
        {
            id: 'unireserve',
            number: '01',
            title: 'UNiReserve',
            subtitle: 'School Uniform Reservation and Queueing System',
            category: 'Web System',
            shortDescription:
                'School Uniform Reservation and Queueing System with organized order scheduling and claiming notifications.',
            overview:
                'A web-based reservation and queue management platform built to organize school uniform sizing requests, inventory tracking, and student claiming schedules.',
            problem:
                'Manual uniform distribution often leads to crowded claiming lines, unrecorded reservations, and mismatched size availability.',
            solution:
                'UNiReserve streamlines student uniform reservations online and coordinates structured claiming queues so staff and students can track order readiness cleanly.',
            objectives: [
                'Digitize school uniform reservations and size selection',
                'Reduce claiming bottlenecks with structured queue tickets',
                'Provide clear order status updates for students and staff',
            ],
            features: [
                'Online uniform reservation and size selection',
                'Structured queue ticketing and claiming slot tracking',
                'Real-time order status updates and notifications',
                'Administrative inventory and reservation management',
            ],
            role: 'Full-Stack Developer',
            technologies: ['Laravel', 'React', 'MySQL'],
            outcome: '',
            image: '',
            gallery: [],
            imageAlt: 'UNiReserve school uniform reservation system screenshot',
            githubUrl: '',
            liveUrl: '',
        },
        {
            id: 'e-mortabang',
            number: '02',
            title: 'E-MorTabang',
            subtitle:
                'PAWASCO Mortuary Contribution Collection and Payment Delay Prediction System',
            category: 'Predictive System',
            shortDescription:
                'PAWASCO Mortuary Contribution Collection and Payment Delay Prediction System for proactive tracking and forecasting.',
            overview:
                'A collection management and predictive analytics system tailored for PAWASCO to digitize mortuary contribution records and forecast potential payment delays.',
            problem:
                'Tracking recurring mortuary contributions manually makes it difficult to spot overdue patterns early and plan collection follow-ups.',
            solution:
                'E-MorTabang digitizes PAWASCO contribution collection records and integrates payment delay prediction to surface at-risk accounts ahead of time.',
            objectives: [
                'Centralize PAWASCO member contribution ledgers and receipts',
                'Forecast potential payment delays using historical patterns',
                'Support timely administrative follow-ups and reporting',
            ],
            features: [
                'Member ledger and mortuary contribution tracking',
                'Payment delay prediction and risk classification',
                'Collection summaries and reporting dashboard',
                'Timely reminders for upcoming or delayed dues',
            ],
            role: 'Full-Stack & Predictive Modeling Developer',
            technologies: ['Laravel', 'Machine Learning', 'MySQL'],
            outcome: '',
            image: '',
            gallery: [],
            imageAlt: 'E-MorTabang contribution and prediction system screenshot',
            githubUrl: '',
            liveUrl: '',
        },
        {
            id: 'lgu-activity-scheduling',
            number: '03',
            title: 'LGU Activity Scheduling System',
            subtitle:
                'Interval Overlap Detection and Weighted Scoring for Alternative Schedule Recommendation',
            category: 'Scheduling Engine',
            shortDescription:
                'Interval Overlap Detection and Weighted Scoring for detecting venue conflicts and recommending alternative schedules.',
            overview:
                'An algorithmic event scheduling system for local government units that detects overlapping reservations and ranks viable alternative time slots.',
            problem:
                'Coordinating multiple local government unit events across shared venues and time windows frequently causes overlapping bookings and manual rescheduling.',
            solution:
                'Uses interval overlap detection to catch schedule conflicts immediately and applies weighted scoring to rank and recommend optimal alternative slots.',
            objectives: [
                'Detect venue and time-interval overlaps automatically',
                'Recommend ranked alternative schedules via weighted scoring',
                'Maintain a centralized LGU activity calendar and booking flow',
            ],
            features: [
                'Automated interval overlap conflict detection',
                'Weighted scoring engine for alternative schedule suggestions',
                'Centralized LGU activity calendar and booking workflow',
                'Clear conflict resolution view for coordinators',
            ],
            role: 'System Architect & Developer',
            technologies: ['Laravel', 'Algorithm', 'MySQL'],
            outcome: '',
            image: '',
            gallery: [],
            imageAlt: 'LGU Activity Scheduling System screenshot',
            githubUrl: '',
            liveUrl: '',
        },
        {
            id: 'food-delivery-system',
            number: '04',
            title: 'Food Delivery System',
            subtitle: 'Academic Web Development Project',
            category: 'Web Application',
            shortDescription:
                'Online food ordering and delivery web application featuring interactive menus, cart management, and order tracking.',
            overview:
                'An academic web application delivering a clean online menu experience, cart workflow, and real-time order progress tracking.',
            problem:
                'Customers and small food stalls need a straightforward browser interface for browsing menus, placing orders, and monitoring order progress.',
            solution:
                'Built a responsive web storefront and order flow with clear menu categorization, interactive cart updates, and real-time order status tracking.',
            objectives: [
                'Create an intuitive menu browsing and filtering interface',
                'Streamline cart updates and checkout flow in the browser',
                'Display clear order status and delivery progress updates',
            ],
            features: [
                'Responsive menu browsing and item filtering',
                'Interactive cart and checkout flow',
                'Order summary and delivery status tracking',
            ],
            role: 'Frontend & Web Developer',
            technologies: ['HTML', 'CSS', 'JavaScript'],
            outcome: '',
            image: '',
            gallery: [],
            imageAlt: 'Food Delivery System web application screenshot',
            githubUrl: '',
            liveUrl: '',
        },
    ];

    var HIGHLIGHTED_SKILLS = [
        'Laravel',
        'React',
        'Tailwind CSS',
        'PHP',
        'MySQL',
        'Python',
        'Figma',
        'Git & GitHub',
        'Linux',
    ];

    var SKILLS = [
        {
            id: 'frontend',
            number: '01',
            title: 'Frontend Development',
            iconName: 'layout',
            variant: 'light',
            summary:
                'Building responsive, accessible interfaces with component-driven architecture and refined editorial styling.',
            appliedIn: ['UNiReserve', 'Food Delivery System', 'Developer Portfolio'],
            skills: [
                'React',
                'Tailwind CSS',
                'HTML5',
                'CSS3',
                'JavaScript',
                'TypeScript',
            ],
        },
        {
            id: 'backend',
            number: '02',
            title: 'Backend Development',
            iconName: 'server',
            variant: 'dark',
            summary:
                'Designing server-side application logic, Inertia-powered workflows, and clean RESTful endpoints.',
            appliedIn: [
                'UNiReserve',
                'E-MorTabang',
                'LGU Activity Scheduling System',
            ],
            skills: ['Laravel', 'PHP', 'RESTful APIs', 'Inertia.js'],
        },
        {
            id: 'database',
            number: '03',
            title: 'Database Management',
            iconName: 'database',
            variant: 'light',
            summary:
                'Structuring relational schemas, contribution ledgers, and conflict-aware scheduling queries.',
            appliedIn: [
                'UNiReserve',
                'E-MorTabang',
                'LGU Activity Scheduling System',
            ],
            skills: ['MySQL', 'SQLite', 'Database Design'],
        },
        {
            id: 'languages',
            number: '04',
            title: 'Programming Languages',
            iconName: 'code',
            variant: 'khaki',
            summary:
                'Writing maintainable application code across web backends, interactive frontends, and predictive scripts.',
            appliedIn: [
                'E-MorTabang',
                'LGU Activity Scheduling System',
                'Food Delivery System',
            ],
            skills: ['PHP', 'JavaScript', 'Python', 'SQL'],
        },
        {
            id: 'design',
            number: '05',
            title: 'UI/UX Design',
            iconName: 'palette',
            variant: 'light',
            summary:
                'Crafting clean visual hierarchy, wireframes, and responsive layouts focused on clarity and usability.',
            appliedIn: ['UNiReserve', 'Food Delivery System', 'Developer Portfolio'],
            skills: ['Figma', 'Responsive Design', 'Wireframing'],
        },
        {
            id: 'tools',
            number: '06',
            title: 'Development Tools',
            iconName: 'wrench',
            variant: 'khaki',
            summary:
                'Managing version control, local development environments, and fast modern frontend bundling.',
            appliedIn: ['All Academic & Portfolio Projects'],
            skills: ['Git & GitHub', 'Linux', 'VS Code', 'Vite'],
        },
    ];

    var CERTIFICATES = [
        {
            id: 'cert-1',
            title: '[Edit: Certificate or Achievement Title]',
            issuer: '[Edit: Issuing Organization / Institution]',
            date: '[Edit: Year or Date]',
            category: 'Certification',
            description:
                '[Edit: Brief description of the training, workshop, hackathon, or academic recognition.]',
            fileUrl: '',
            credentialUrl: '',
        },
        {
            id: 'cert-2',
            title: '[Edit: Academic Honor or Competition Award]',
            issuer: '[Edit: Davao del Sur State College / Event]',
            date: '[Edit: Year or Date]',
            category: 'Achievement',
            description:
                '[Edit: Add details about your academic distinction, dean’s list, or IT project showcase recognition.]',
            fileUrl: '',
            credentialUrl: '',
        },
        {
            id: 'cert-3',
            title: '[Edit: Technical Seminar or Bootcamp Certificate]',
            issuer: '[Edit: Issuing Organization]',
            date: '[Edit: Year or Date]',
            category: 'Workshop',
            description:
                '[Edit: Summarize the technical topic covered, e.g., Web Development, Machine Learning, or UI/UX.]',
            fileUrl: '',
            credentialUrl: '',
        },
    ];

    // ----------------------------------------------------------------------
    // Helpers
    // ----------------------------------------------------------------------

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function iconSvg(name) {
        var common =
            'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
        switch (name) {
            case 'layout':
                return '<svg ' + common + '><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>';
            case 'server':
                return '<svg ' + common + '><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>';
            case 'database':
                return '<svg ' + common + '><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>';
            case 'code':
                return '<svg ' + common + '><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>';
            case 'palette':
                return '<svg ' + common + '><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>';
            case 'wrench':
                return '<svg ' + common + '><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';
            case 'award':
                return '<svg width="16" height="16" ' + common + '><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>';
            case 'trophy':
                return '<svg width="16" height="16" ' + common + '><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>';
            case 'workshop':
                return '<svg width="16" height="16" ' + common + '><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
            case 'arrow':
                return '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
            case 'close':
                return '<svg width="20" height="20" ' + common + '><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
            case 'image':
                return '<svg width="20" height="20" ' + common + '><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
            case 'github':
                return '<svg width="14" height="14" ' + common + '><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>';
            case 'external':
                return '<svg width="14" height="14" ' + common + '><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
            case 'calendar':
                return '<svg width="12" height="12" ' + common + '><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>';
            case 'check':
                return '<svg width="16" height="16" ' + common + '><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
            default:
                return '';
        }
    }

    // ----------------------------------------------------------------------
    // Theme Toggle (Light / Dark Mode)
    // ----------------------------------------------------------------------

    function getResolvedDark() {
        return document.documentElement.classList.contains('dark');
    }

    function applyThemeMode(mode) {
        var isDark = mode === 'dark';
        document.documentElement.classList.toggle('dark', isDark);
        document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
        try {
            localStorage.setItem('appearance', mode);
        } catch (e) {}
        syncThemeButtons(isDark);
    }

    function syncThemeButtons(isDark) {
        var desktopButtons = document.querySelectorAll('[data-theme-set]');
        desktopButtons.forEach(function (btn) {
            var target = btn.getAttribute('data-theme-set');
            var active = (isDark && target === 'dark') || (!isDark && target === 'light');
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        var moonIcon = document.getElementById('mobile-theme-icon-moon');
        var sunIcon = document.getElementById('mobile-theme-icon-sun');
        if (moonIcon && sunIcon) {
            moonIcon.hidden = isDark;
            sunIcon.hidden = !isDark;
        }
    }

    function initTheme() {
        syncThemeButtons(getResolvedDark());

        document.querySelectorAll('[data-theme-set]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                applyThemeMode(btn.getAttribute('data-theme-set'));
            });
        });

        var mobileToggle = document.getElementById('mobile-theme-toggle');
        if (mobileToggle) {
            mobileToggle.addEventListener('click', function () {
                applyThemeMode(getResolvedDark() ? 'light' : 'dark');
            });
        }
    }

    // ----------------------------------------------------------------------
    // Mobile Drawer & Active Section Observer
    // ----------------------------------------------------------------------

    function initNavigation() {
        var menuBtn = document.getElementById('mobile-menu-toggle');
        var drawer = document.getElementById('mobile-drawer-nav');
        var iconOpen = document.getElementById('mobile-menu-icon-open');
        var iconClose = document.getElementById('mobile-menu-icon-close');

        function setDrawer(open) {
            if (!menuBtn || !drawer) return;
            drawer.hidden = !open;
            menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            menuBtn.setAttribute(
                'aria-label',
                open ? 'Close navigation menu' : 'Open navigation menu'
            );
            if (iconOpen && iconClose) {
                iconOpen.hidden = open;
                iconClose.hidden = !open;
            }
        }

        if (menuBtn && drawer) {
            menuBtn.addEventListener('click', function () {
                setDrawer(drawer.hidden);
            });

            drawer.querySelectorAll('a').forEach(function (link) {
                link.addEventListener('click', function () {
                    setDrawer(false);
                });
            });

            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && !drawer.hidden) {
                    setDrawer(false);
                }
            });
        }

        // Active section tracking via IntersectionObserver
        var sectionIds = [
            'home',
            'projects',
            'about',
            'skills',
            'certificates',
            'contact',
        ];
        var sections = sectionIds
            .map(function (id) {
                return document.getElementById(id);
            })
            .filter(Boolean);

        function setActiveNav(activeId) {
            document.querySelectorAll('.sidebar-item').forEach(function (item) {
                var isMatch = item.getAttribute('data-nav') === activeId;
                item.classList.toggle('is-active', isMatch);
                var link = item.querySelector('a');
                if (link) {
                    if (isMatch) {
                        link.setAttribute('aria-current', 'location');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                }
            });

            document
                .querySelectorAll('[data-nav-mobile]')
                .forEach(function (link) {
                    var isMatch =
                        link.getAttribute('data-nav-mobile') === activeId;
                    link.classList.toggle('is-active', isMatch);
                    if (isMatch) {
                        link.setAttribute('aria-current', 'location');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
        }

        if ('IntersectionObserver' in window && sections.length > 0) {
            var observer = new IntersectionObserver(
                function (entries) {
                    var visible = entries
                        .filter(function (entry) {
                            return entry.isIntersecting;
                        })
                        .sort(function (a, b) {
                            return b.intersectionRatio - a.intersectionRatio;
                        });

                    if (visible.length > 0) {
                        setActiveNav(visible[0].target.id);
                    }
                },
                {
                    rootMargin: '-25% 0px -55% 0px',
                    threshold: [0.1, 0.25, 0.5],
                }
            );

            sections.forEach(function (sec) {
                observer.observe(sec);
            });
        }
    }

    // ----------------------------------------------------------------------
    // Native <dialog> Modal Helper + Light-Dismiss Fallback
    // ----------------------------------------------------------------------

    function attachDialogLightDismiss(dialog) {
        if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

        var pressedOutside = false;
        function isOutside(e) {
            var rect = dialog.getBoundingClientRect();
            return (
                e.clientX < rect.left ||
                e.clientX > rect.right ||
                e.clientY < rect.top ||
                e.clientY > rect.bottom
            );
        }

        dialog.addEventListener('pointerdown', function (e) {
            pressedOutside = isOutside(e);
        });
        dialog.addEventListener('pointerup', function (e) {
            if (pressedOutside && isOutside(e)) {
                dialog.close();
            }
        });
    }

    // ----------------------------------------------------------------------
    // Render Featured Projects & Modal
    // ----------------------------------------------------------------------

    function renderProjects() {
        var grid = document.getElementById('projects-grid');
        var modal = document.getElementById('project-modal');
        var modalContent = document.getElementById('project-modal-content');
        if (!grid) return;

        attachDialogLightDismiss(modal);

        grid.innerHTML = PROJECTS.map(function (project, index) {
            var cardClass =
                index % 2 === 1 ? 'project-card-khaki' : 'project-card-cream';
            var hasImg = project.image.trim().length > 0;
            var hasGithub = project.githubUrl.trim().length > 0;
            var hasLive = project.liveUrl.trim().length > 0;

            var mediaHtml = hasImg
                ? '<img src="' +
                  escapeHtml(project.image) +
                  '" alt="' +
                  escapeHtml(project.imageAlt) +
                  '" width="1200" height="750" loading="lazy" decoding="async" />'
                : '<div class="project-placeholder">' +
                  '<span class="project-placeholder-icon">' +
                  iconSvg('image') +
                  '</span>' +
                  '<p class="project-placeholder-title">' +
                  escapeHtml(project.title) +
                  '</p>' +
                  '<p class="project-placeholder-hint">Add actual screenshot in <code>assets/images/</code></p>' +
                  '</div>';

            var techHtml = project.technologies
                .map(function (tech) {
                    return (
                        '<li class="glass-badge tech-pill">' +
                        escapeHtml(tech) +
                        '</li>'
                    );
                })
                .join('');

            var linksHtml = '';
            if (hasGithub) {
                linksHtml +=
                    '<a href="' +
                    escapeHtml(project.githubUrl) +
                    '" target="_blank" rel="noopener noreferrer" aria-label="' +
                    escapeHtml(project.title) +
                    ' source code on GitHub" class="btn btn-outline btn-sm">' +
                    iconSvg('github') +
                    '<span>GitHub</span></a>';
            }
            if (hasLive) {
                linksHtml +=
                    '<a href="' +
                    escapeHtml(project.liveUrl) +
                    '" target="_blank" rel="noopener noreferrer" aria-label="' +
                    escapeHtml(project.title) +
                    ' live demo" class="btn btn-outline btn-sm">' +
                    iconSvg('external') +
                    '<span>Live Demo</span></a>';
            }

            return (
                '<div class="reveal" data-delay="' +
                index * 80 +
                '">' +
                '<article class="project-card ' +
                cardClass +
                '">' +
                '<div>' +
                '<div class="glass-screenshot project-preview">' +
                mediaHtml +
                '<span class="glass-badge project-cat-badge">' +
                escapeHtml(project.number + ' · ' + project.category) +
                '</span>' +
                '</div>' +
                '<h3 class="project-title">' +
                escapeHtml(project.title) +
                '</h3>' +
                '<p class="project-subtitle">' +
                escapeHtml(project.subtitle) +
                '</p>' +
                '<p class="project-desc">' +
                escapeHtml(project.shortDescription) +
                '</p>' +
                '<ul class="tech-pill-list" aria-label="Technologies used in ' +
                escapeHtml(project.title) +
                '">' +
                techHtml +
                '</ul>' +
                '</div>' +
                '<div class="project-actions">' +
                '<button type="button" class="btn btn-primary btn-sm" data-project-id="' +
                escapeHtml(project.id) +
                '">' +
                '<span>View Details</span>' +
                iconSvg('arrow') +
                '</button>' +
                linksHtml +
                '</div>' +
                '</article>' +
                '</div>'
            );
        }).join('');

        grid.querySelectorAll('[data-project-id]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var id = btn.getAttribute('data-project-id');
                var proj = PROJECTS.find(function (p) {
                    return p.id === id;
                });
                if (!proj || !modal || !modalContent) return;

                var hasImg = proj.image.trim().length > 0;
                var mediaBlock = hasImg
                    ? '<img src="' +
                      escapeHtml(proj.image) +
                      '" alt="' +
                      escapeHtml(proj.imageAlt) +
                      '" style="width:100%;aspect-ratio:16/9;object-fit:cover;display:block;" />'
                    : '<div class="project-placeholder" style="aspect-ratio:16/9;">' +
                      '<span class="project-placeholder-icon">' +
                      iconSvg('image') +
                      '</span>' +
                      '<p class="project-placeholder-title">' +
                      escapeHtml(proj.title) +
                      ' Screenshot</p>' +
                      '<p class="project-placeholder-hint">Place screenshot in <code>assets/images/</code> and set <code>image</code> in <code>js/script.js</code></p>' +
                      '</div>';

                var objectivesHtml =
                    proj.objectives && proj.objectives.length
                        ? '<div class="modal-section">' +
                          '<h2 class="section-label">Objectives</h2>' +
                          '<ul class="modal-bullet-list">' +
                          proj.objectives
                              .map(function (o) {
                                  return (
                                      '<li class="modal-bullet-item"><span class="modal-bullet-dot" aria-hidden="true"></span><span>' +
                                      escapeHtml(o) +
                                      '</span></li>'
                                  );
                              })
                              .join('') +
                          '</ul></div>'
                        : '';

                var featuresHtml = proj.features.length
                    ? '<div class="modal-section">' +
                      '<h2 class="section-label">Key Features</h2>' +
                      '<ul class="modal-bullet-list two-col">' +
                      proj.features
                          .map(function (f) {
                              return (
                                  '<li class="modal-bullet-item"><span class="modal-bullet-dot" aria-hidden="true"></span><span>' +
                                  escapeHtml(f) +
                                  '</span></li>'
                              );
                          })
                          .join('') +
                      '</ul></div>'
                    : '';

                var techList = proj.technologies
                    .map(function (t) {
                        return (
                            '<li class="glass-badge tech-pill">' +
                            escapeHtml(t) +
                            '</li>'
                        );
                    })
                    .join('');

                var footerLinks = '';
                if (proj.githubUrl.trim() || proj.liveUrl.trim()) {
                    footerLinks = '<div class="modal-actions">';
                    if (proj.githubUrl.trim()) {
                        footerLinks +=
                            '<a href="' +
                            escapeHtml(proj.githubUrl) +
                            '" target="_blank" rel="noopener noreferrer" class="btn btn-primary">' +
                            iconSvg('github') +
                            '<span>Source Code</span></a>';
                    }
                    if (proj.liveUrl.trim()) {
                        footerLinks +=
                            '<a href="' +
                            escapeHtml(proj.liveUrl) +
                            '" target="_blank" rel="noopener noreferrer" class="btn btn-outline">' +
                            iconSvg('external') +
                            '<span>Live Demo</span></a>';
                    }
                    footerLinks += '</div>';
                }

                modalContent.innerHTML =
                    '<div class="modal-header">' +
                    '<div>' +
                    '<p class="section-label">' +
                    escapeHtml(proj.number + ' — ' + proj.category) +
                    '</p>' +
                    '<h1 id="project-modal-title" class="modal-title">' +
                    escapeHtml(proj.title) +
                    '</h1>' +
                    '<p class="project-subtitle">' +
                    escapeHtml(proj.subtitle) +
                    '</p>' +
                    '</div>' +
                    '<button type="button" autofocus aria-label="Close project details" class="modal-close-btn" data-close-modal>' +
                    iconSvg('close') +
                    '</button>' +
                    '</div>' +
                    '<div class="glass-screenshot modal-media">' +
                    mediaBlock +
                    '</div>' +
                    '<div class="modal-section" style="border-top:0;padding-top:0;">' +
                    '<h2 class="section-label">Project Overview</h2>' +
                    '<p class="modal-body-text">' +
                    escapeHtml(proj.overview || proj.shortDescription) +
                    '</p>' +
                    '</div>' +
                    '<div class="modal-section modal-two-col">' +
                    '<div><h2 class="section-label">Context &amp; Problem</h2><p class="modal-body-text">' +
                    escapeHtml(proj.problem) +
                    '</p></div>' +
                    '<div><h2 class="section-label">System Solution</h2><p class="modal-body-text">' +
                    escapeHtml(proj.solution) +
                    '</p></div>' +
                    '</div>' +
                    objectivesHtml +
                    featuresHtml +
                    '<div class="modal-section">' +
                    '<h2 class="section-label">Role</h2>' +
                    '<p class="modal-body-text" style="font-family:var(--font-serif);font-size:1.125rem;">' +
                    escapeHtml(proj.role) +
                    '</p>' +
                    '<h2 class="section-label" style="margin-top:1.25rem;">Technologies Used</h2>' +
                    '<ul class="tech-pill-list">' +
                    techList +
                    '</ul>' +
                    '</div>' +
                    footerLinks;

                modalContent
                    .querySelector('[data-close-modal]')
                    .addEventListener('click', function () {
                        modal.close();
                    });
                modal.showModal();
            });
        });
    }

    // ----------------------------------------------------------------------
    // Render Technical Skills, Interactive Filters, Modal & Scroll Indicator
    // ----------------------------------------------------------------------

    function renderSkills() {
        var filterList = document.getElementById('skills-filter-list');
        var grid = document.getElementById('skills-grid');
        var modal = document.getElementById('skill-modal');
        var modalContent = document.getElementById('skill-modal-content');
        if (!filterList || !grid) return;

        attachDialogLightDismiss(modal);

        var activeFilter = null;

        filterList.innerHTML = HIGHLIGHTED_SKILLS.map(function (badge) {
            return (
                '<li><button type="button" class="glass-badge skill-filter-btn" aria-pressed="false" data-skill-filter="' +
                escapeHtml(badge) +
                '">' +
                escapeHtml(badge) +
                '</button></li>'
            );
        }).join('');

        grid.innerHTML = SKILLS.map(function (cat, index) {
            var isLight = cat.variant === 'light';
            var themeClass =
                cat.variant === 'dark'
                    ? 'skill-card-dark'
                    : cat.variant === 'khaki'
                      ? 'skill-card-khaki'
                      : 'skill-card-light';

            var wave1Fill = isLight
                ? 'rgba(220, 203, 181, 0.34)'
                : 'rgba(248, 245, 239, 0.08)';
            var wave2Fill = isLight
                ? 'rgba(169, 149, 128, 0.16)'
                : 'rgba(48, 33, 23, 0.22)';

            var tagsHtml = cat.skills
                .map(function (s) {
                    return '<li class="skill-tag">' + escapeHtml(s) + '</li>';
                })
                .join('');

            return (
                '<div class="reveal" data-delay="' +
                index * 70 +
                '">' +
                '<button type="button" class="skill-card ' +
                themeClass +
                '" data-skill-id="' +
                escapeHtml(cat.id) +
                '" aria-label="View ' +
                escapeHtml(cat.title) +
                ' details">' +
                '<svg aria-hidden="true" viewBox="0 0 320 220" fill="none" preserveAspectRatio="none" class="skill-card-wave">' +
                '<path d="M150 -20C215 35 190 120 275 165C305 180 330 190 340 215L340 -20Z" fill="' +
                wave1Fill +
                '"/>' +
                '<path d="M70 230C120 155 215 160 285 95C315 67 330 35 340 0L340 230Z" fill="' +
                wave2Fill +
                '"/>' +
                '</svg>' +
                '<div class="skill-card-top">' +
                '<div class="skill-card-icon-group">' +
                '<span class="skill-icon-box">' +
                iconSvg(cat.iconName) +
                '</span>' +
                '<span class="skill-v-line" aria-hidden="true"></span>' +
                '</div>' +
                '<span class="skill-num">' +
                escapeHtml(cat.number) +
                '</span>' +
                '</div>' +
                '<div class="skill-card-body">' +
                '<h3 class="skill-card-title">' +
                escapeHtml(cat.title) +
                '</h3>' +
                '<ul class="skill-tag-list">' +
                tagsHtml +
                '</ul>' +
                '</div>' +
                '<span class="skill-arrow-circle" aria-hidden="true">' +
                iconSvg('arrow') +
                '</span>' +
                '</button>' +
                '</div>'
            );
        }).join('');

        // Filter pill interactions
        filterList
            .querySelectorAll('[data-skill-filter]')
            .forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var badge = btn.getAttribute('data-skill-filter');
                    activeFilter = activeFilter === badge ? null : badge;

                    filterList
                        .querySelectorAll('[data-skill-filter]')
                        .forEach(function (other) {
                            var isSel =
                                other.getAttribute('data-skill-filter') ===
                                activeFilter;
                            other.classList.toggle('is-active', isSel);
                            other.setAttribute(
                                'aria-pressed',
                                isSel ? 'true' : 'false'
                            );
                        });

                    grid.querySelectorAll('[data-skill-id]').forEach(
                        function (card) {
                            var cat = SKILLS.find(function (c) {
                                return (
                                    c.id === card.getAttribute('data-skill-id')
                                );
                            });
                            if (!cat || !activeFilter) {
                                card.classList.remove('is-dimmed');
                                return;
                            }
                            var matches = cat.skills.some(function (s) {
                                return (
                                    s.toLowerCase() ===
                                    activeFilter.toLowerCase()
                                );
                            });
                            card.classList.toggle('is-dimmed', !matches);
                        }
                    );
                });
            });

        // Skill Card Click Modal
        grid.querySelectorAll('[data-skill-id]').forEach(function (card) {
            card.addEventListener('click', function () {
                var cat = SKILLS.find(function (c) {
                    return c.id === card.getAttribute('data-skill-id');
                });
                if (!cat || !modal || !modalContent) return;

                var techHtml = cat.skills
                    .map(function (s) {
                        return (
                            '<li class="glass-badge tech-pill">' +
                            escapeHtml(s) +
                            '</li>'
                        );
                    })
                    .join('');

                var appliedHtml = cat.appliedIn
                    .map(function (name) {
                        return (
                            '<li style="font-size:0.8125rem;font-weight:500;">&bull; ' +
                            escapeHtml(name) +
                            '</li>'
                        );
                    })
                    .join('');

                modalContent.innerHTML =
                    '<div class="modal-header">' +
                    '<div>' +
                    '<p class="section-label">' +
                    escapeHtml(cat.number) +
                    ' &mdash; Tech Stack Focus</p>' +
                    '<h1 id="skill-modal-title" class="modal-title">' +
                    escapeHtml(cat.title) +
                    '</h1>' +
                    '</div>' +
                    '<button type="button" autofocus aria-label="Close skill details" class="modal-close-btn" data-close-modal>' +
                    iconSvg('close') +
                    '</button>' +
                    '</div>' +
                    '<p class="modal-body-text" style="margin-top:1.25rem;">' +
                    escapeHtml(cat.summary) +
                    '</p>' +
                    '<div class="modal-section">' +
                    '<h2 class="section-label">Core Technologies</h2>' +
                    '<ul class="tech-pill-list">' +
                    techHtml +
                    '</ul>' +
                    '</div>' +
                    '<div class="modal-section">' +
                    '<h2 class="section-label">Applied In</h2>' +
                    '<ul style="margin-top:0.625rem;display:flex;flex-wrap:wrap;gap:0.75rem;">' +
                    appliedHtml +
                    '</ul>' +
                    '</div>' +
                    '<div class="modal-actions" style="justify-content:flex-end;">' +
                    '<a href="#projects" class="btn btn-primary" data-jump-projects>' +
                    '<span>View Projects</span>' +
                    iconSvg('arrow') +
                    '</a>' +
                    '</div>';

                modalContent
                    .querySelector('[data-close-modal]')
                    .addEventListener('click', function () {
                        modal.close();
                    });
                modalContent
                    .querySelector('[data-jump-projects]')
                    .addEventListener('click', function () {
                        modal.close();
                    });

                modal.showModal();
            });
        });

        // Hide mouse-scroll indicator once user scrolls past #skills
        var skillsSection = document.getElementById('skills');
        var indicator = document.getElementById('scroll-indicator');
        if (skillsSection && indicator) {
            var updateIndicator = function () {
                var rect = skillsSection.getBoundingClientRect();
                indicator.classList.toggle(
                    'is-hidden',
                    rect.bottom < window.innerHeight * 0.72
                );
            };
            updateIndicator();
            window.addEventListener('scroll', updateIndicator, {
                passive: true,
            });
        }
    }

    // ----------------------------------------------------------------------
    // Render Certificates & Achievements + Preview Modal
    // ----------------------------------------------------------------------

    function getCertIcon(category) {
        var norm = category.toLowerCase();
        if (norm.indexOf('achievement') !== -1 || norm.indexOf('award') !== -1) {
            return 'trophy';
        }
        if (
            norm.indexOf('workshop') !== -1 ||
            norm.indexOf('seminar') !== -1 ||
            norm.indexOf('bootcamp') !== -1
        ) {
            return 'workshop';
        }
        return 'award';
    }

    function renderCertificates() {
        var grid = document.getElementById('certs-grid');
        var modal = document.getElementById('certificate-modal');
        var modalContent = document.getElementById('certificate-modal-content');
        if (!grid) return;

        attachDialogLightDismiss(modal);

        grid.innerHTML = CERTIFICATES.map(function (cert, index) {
            var cardClass =
                index % 2 === 1 ? 'cert-card-champagne' : 'cert-card-cream';
            var hasCredUrl = cert.credentialUrl.trim().length > 0;
            var icon = getCertIcon(cert.category);

            var verifyLink = hasCredUrl
                ? '<a href="' +
                  escapeHtml(cert.credentialUrl) +
                  '" target="_blank" rel="noopener noreferrer" aria-label="Verify ' +
                  escapeHtml(cert.title) +
                  '" class="btn btn-outline btn-sm"><span>Verify</span>' +
                  iconSvg('external') +
                  '</a>'
                : '';

            return (
                '<div class="reveal" data-delay="' +
                index * 80 +
                '">' +
                '<article class="cert-card ' +
                cardClass +
                '">' +
                '<div>' +
                '<div class="cert-top">' +
                '<span class="cert-icon-box">' +
                iconSvg(icon) +
                '</span>' +
                '<span class="glass-badge cert-cat-badge">' +
                escapeHtml(cert.category) +
                '</span>' +
                '</div>' +
                '<h3 class="cert-title">' +
                escapeHtml(cert.title) +
                '</h3>' +
                '<p class="cert-issuer">' +
                escapeHtml(cert.issuer) +
                '</p>' +
                '<p class="cert-date">' +
                iconSvg('calendar') +
                '<span>' +
                escapeHtml(cert.date) +
                '</span></p>' +
                '<p class="cert-desc">' +
                escapeHtml(cert.description) +
                '</p>' +
                '</div>' +
                '<div class="cert-footer">' +
                '<button type="button" class="btn btn-primary btn-sm" data-cert-id="' +
                escapeHtml(cert.id) +
                '">' +
                '<span>View Certificate</span>' +
                iconSvg('arrow') +
                '</button>' +
                verifyLink +
                '</div>' +
                '</article>' +
                '</div>'
            );
        }).join('');

        grid.querySelectorAll('[data-cert-id]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var cert = CERTIFICATES.find(function (c) {
                    return c.id === btn.getAttribute('data-cert-id');
                });
                if (!cert || !modal || !modalContent) return;

                var fileUrl = (cert.fileUrl || '').trim();
                var hasFile = fileUrl.length > 0;
                var isPdf = fileUrl.toLowerCase().endsWith('.pdf');
                var hasCred = cert.credentialUrl.trim().length > 0;

                var previewBlock = hasFile
                    ? isPdf
                        ? '<iframe title="' +
                          escapeHtml(cert.title) +
                          ' PDF preview" src="' +
                          escapeHtml(fileUrl) +
                          '" style="width:100%;height:460px;border:0;background:var(--ivory);"></iframe>'
                        : '<img src="' +
                          escapeHtml(fileUrl) +
                          '" alt="' +
                          escapeHtml(cert.title) +
                          ' certificate" style="width:100%;max-height:520px;object-fit:contain;display:block;" />'
                    : '<div class="project-placeholder" style="aspect-ratio:16/10;">' +
                      '<span class="cert-icon-box" style="width:3.5rem;height:3.5rem;">' +
                      iconSvg('award') +
                      '</span>' +
                      '<p class="project-placeholder-title" style="margin-top:1rem;">Certificate Preview Ready</p>' +
                      '<p class="project-placeholder-hint">Place your certificate image or PDF in <code>assets/images/</code> and set <code>fileUrl</code> in <code>js/script.js</code>.</p>' +
                      '</div>';

                var actionsHtml = '';
                if (hasFile || hasCred) {
                    actionsHtml = '<div class="modal-actions">';
                    if (hasFile) {
                        actionsHtml +=
                            '<a href="' +
                            escapeHtml(fileUrl) +
                            '" target="_blank" rel="noopener noreferrer" class="btn btn-outline"><span>Open Full File</span></a>';
                    }
                    if (hasCred) {
                        actionsHtml +=
                            '<a href="' +
                            escapeHtml(cert.credentialUrl) +
                            '" target="_blank" rel="noopener noreferrer" class="btn btn-primary">' +
                            iconSvg('external') +
                            '<span>Verify Credential</span></a>';
                    }
                    actionsHtml += '</div>';
                }

                modalContent.innerHTML =
                    '<div class="modal-header">' +
                    '<div>' +
                    '<p class="section-label">' +
                    escapeHtml(cert.category + ' · ' + cert.date) +
                    '</p>' +
                    '<h1 id="certificate-modal-title" class="modal-title">' +
                    escapeHtml(cert.title) +
                    '</h1>' +
                    '<p class="cert-issuer">' +
                    escapeHtml(cert.issuer) +
                    '</p>' +
                    '</div>' +
                    '<button type="button" autofocus aria-label="Close certificate preview" class="modal-close-btn" data-close-modal>' +
                    iconSvg('close') +
                    '</button>' +
                    '</div>' +
                    '<div class="glass-screenshot modal-media">' +
                    previewBlock +
                    '</div>' +
                    '<p class="modal-body-text" style="margin-top:1.5rem;">' +
                    escapeHtml(cert.description) +
                    '</p>' +
                    actionsHtml;

                modalContent
                    .querySelector('[data-close-modal]')
                    .addEventListener('click', function () {
                        modal.close();
                    });

                modal.showModal();
            });
        });
    }

    // ----------------------------------------------------------------------
    // Scroll-Reveal Observer (One-Shot)
    // ----------------------------------------------------------------------

    function initScrollReveals() {
        var targets = document.querySelectorAll('.reveal');
        var reduced =
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduced || !('IntersectionObserver' in window)) {
            targets.forEach(function (el) {
                el.classList.add('is-visible');
            });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    var delay = parseInt(
                        entry.target.getAttribute('data-delay') || '0',
                        10
                    );
                    if (delay > 0) {
                        entry.target.style.transitionDelay = delay + 'ms';
                    }
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12 }
        );

        targets.forEach(function (el) {
            observer.observe(el);
        });
    }

    // ----------------------------------------------------------------------
    // Contact Form Validation & Submission (mailto or static endpoint)
    // ----------------------------------------------------------------------

    function initContactForm() {
        var form = document.getElementById('contact-form');
        var nameInput = document.getElementById('contact-name');
        var emailInput = document.getElementById('contact-email');
        var msgInput = document.getElementById('contact-message');
        var statusEl = document.getElementById('contact-status');
        var submitBtn = document.getElementById('contact-submit-btn');
        if (!form || !nameInput || !emailInput || !msgInput || !statusEl) {
            return;
        }

        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var touched = { name: false, email: false, message: false };

        function validate(field, value) {
            var trimmed = value.trim();
            if (field === 'name' && trimmed.length < 2) {
                return 'Please enter your name (at least 2 characters).';
            }
            if (field === 'email' && !emailRegex.test(trimmed)) {
                return 'Please enter a valid email address.';
            }
            if (field === 'message' && trimmed.length < 10) {
                return 'Please enter a message (at least 10 characters).';
            }
            return '';
        }

        function setError(input, errorId, message) {
            var errorEl = document.getElementById(errorId);
            if (!errorEl) return;
            if (message) {
                input.setAttribute('aria-invalid', 'true');
                input.setAttribute('aria-describedby', errorId);
                errorEl.textContent = message;
                errorEl.hidden = false;
            } else {
                input.removeAttribute('aria-invalid');
                input.removeAttribute('aria-describedby');
                errorEl.textContent = '';
                errorEl.hidden = true;
            }
        }

        function bindField(input, field, errorId) {
            input.addEventListener('blur', function () {
                touched[field] = true;
                setError(input, errorId, validate(field, input.value));
            });
            input.addEventListener('input', function () {
                if (touched[field]) {
                    var err = validate(field, input.value);
                    if (!err) setError(input, errorId, '');
                }
                if (statusEl.textContent) statusEl.textContent = '';
            });
        }

        bindField(nameInput, 'name', 'contact-name-error');
        bindField(emailInput, 'email', 'contact-email-error');
        bindField(msgInput, 'message', 'contact-message-error');

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            touched = { name: true, email: true, message: true };
            var nameErr = validate('name', nameInput.value);
            var emailErr = validate('email', emailInput.value);
            var msgErr = validate('message', msgInput.value);

            setError(nameInput, 'contact-name-error', nameErr);
            setError(emailInput, 'contact-email-error', emailErr);
            setError(msgInput, 'contact-message-error', msgErr);

            if (nameErr) {
                nameInput.focus();
                return;
            }
            if (emailErr) {
                emailInput.focus();
                return;
            }
            if (msgErr) {
                msgInput.focus();
                return;
            }

            if (
                SITE.submissionMode === 'endpoint' &&
                SITE.endpointUrl.trim().length > 0
            ) {
                submitBtn.disabled = true;
                statusEl.textContent = 'Sending your message...';
                fetch(SITE.endpointUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        name: nameInput.value.trim(),
                        email: emailInput.value.trim(),
                        message: msgInput.value.trim(),
                    }),
                })
                    .then(function (res) {
                        if (!res.ok) throw new Error('Request failed');
                        statusEl.innerHTML =
                            '<span style="display:inline-flex;align-items:center;gap:0.375rem;">' +
                            iconSvg('check') +
                            'Thank you. Your message has been sent successfully.</span>';
                        form.reset();
                        touched = { name: false, email: false, message: false };
                    })
                    .catch(function () {
                        statusEl.textContent =
                            'Unable to send right now. Please try again or reach out via email directly.';
                    })
                    .finally(function () {
                        submitBtn.disabled = false;
                    });
                return;
            }

            var subject = encodeURIComponent(
                'Portfolio Inquiry from ' + nameInput.value.trim()
            );
            var body = encodeURIComponent(
                'Name: ' +
                    nameInput.value.trim() +
                    '\nEmail: ' +
                    emailInput.value.trim() +
                    '\n\n' +
                    msgInput.value.trim()
            );
            window.location.href =
                'mailto:' +
                SITE.recipientEmail +
                '?subject=' +
                subject +
                '&body=' +
                body;
            statusEl.innerHTML =
                '<span style="display:inline-flex;align-items:center;gap:0.375rem;">' +
                iconSvg('check') +
                'Opening your email client with your prepared message.</span>';
        });
    }

    // ----------------------------------------------------------------------
    // Boot
    // ----------------------------------------------------------------------

    document.addEventListener('DOMContentLoaded', function () {
        var yearEl = document.getElementById('footer-year');
        if (yearEl) {
            yearEl.textContent = String(new Date().getFullYear());
        }

        initTheme();
        initNavigation();
        renderProjects();
        renderSkills();
        renderCertificates();
        initScrollReveals();
        initContactForm();
    });
})();
