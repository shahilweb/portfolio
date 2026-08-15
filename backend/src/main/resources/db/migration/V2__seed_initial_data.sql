-- =========================================================
-- V2__seed_initial_data.sql: Seed Verified Data for Shahil Ahamad
-- =========================================================

-- 1. Default Admin User (Password: Admin@12345)
INSERT INTO users (username, email, password, role)
VALUES ('admin', 'mdshahilahmad884@gmail.com', '$2a$10$e7B8gK8tU8sZ3Y4xU5w2i.oJ1iK7j4V9l2b1n7m4c2x9z6w3a1s0.', 'ROLE_ADMIN');

-- 2. Initial Profile Data
INSERT INTO profiles (
    name, tagline, headline, bio, about_story, email, phone, location, university, degree, duration,
    github_url, linkedin_url, instagram_url, avatar_url, resume_url, is_open_to_work,
    years_of_experience, projects_completed, problem_solving_count, cgpa
)
VALUES (
    'Shahil Ahamad',
    'ASPIRING SOFTWARE DEVELOPER & FULL-STACK DEVELOPER',
    'Crafting High-Performance Full-Stack Systems & Immersive Digital Experiences',
    'BCA student at Integral University (2024–2027) with a deep passion for building scalable full-stack applications, solving algorithmic challenges, and mastering modern software architecture.',
    'I am a dedicated Computer Applications undergraduate at Integral University with a strong foundation in Java, Spring Boot, React, and modern web architectures. My journey in tech is driven by an insatiable curiosity for how systems operate under the hood—from low-level Linux environments and data structures to distributed cloud architectures and interactive 3D interfaces.',
    'mdshahilahmad884@gmail.com',
    '+91 9565963595',
    'Lucknow, Uttar Pradesh, India',
    'Integral University',
    'Bachelor of Computer Applications (BCA)',
    '2024 – 2027',
    'https://github.com/shahilweb',
    'https://www.linkedin.com/in/shahil-ahamad-276337326',
    'https://www.instagram.com/itz_shahil_0007',
    '/assets/shahil-profile.jpg',
    '/assets/resume.pdf',
    TRUE,
    '2+ Years',
    '12+',
    '350+',
    'Pursuing'
);

-- 3. Projects
INSERT INTO projects (title, slug, tagline, description, long_description, category, featured, github_url, live_url, image_url, project_date, display_order)
VALUES 
('Event-Club', 'event-club', 'Full-Stack Event Management & Community Engagement Platform', 'A comprehensive event coordination and management web application designed for clubs and universities.', 'Event-Club is engineered to streamline how college organizations host, coordinate, and manage campus events. Built with modern full-stack technologies, it offers role-based authorization for club organizers and attendees, interactive schedules, automated ticketing, and an intuitive management dashboard.', 'Full-Stack', TRUE, 'https://github.com/shahilweb/Event-Club', 'https://github.com/shahilweb/Event-Club', 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop', '2024 - Present', 1),
('Linux Command Guide', 'linux-command-guide', 'Comprehensive Reference & Practical Mastery of Linux CLI & SysAdmin Workflows', 'An organized handbook and repository detailing essential to advanced Linux terminal operations, bash scripting workflows, process monitoring, file systems, permissions, and network troubleshooting.', 'A curated and extensively documented guide developed for developers, DevOps engineers, and students to master the Linux shell. Contains real-world examples of piping, stream redirection, user management, systemd service management, SSH setups, and automated bash scripts.', 'Systems & Linux', TRUE, 'https://github.com/shahilweb/Linux-Command-Guide', 'https://github.com/shahilweb/Linux-Command-Guide', 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1200&auto=format&fit=crop', '2024 - Present', 2),
('LeetCode Solutions', 'leetcode-solutions', 'Algorithmic Problem Solving & Optimal Data Structure Implementations', 'A structured repository of tested, clean, and time/space-optimal solutions for LeetCode challenges across Arrays, Trees, Dynamic Programming, Graphs, and Backtracking in Java and C++.', 'Demonstrates consistent dedication to algorithmic problem solving and clean computational logic. Every solution is accompanied by time and space complexity analyses and multiple implementation approaches.', 'Algorithms & Problem Solving', TRUE, 'https://github.com/shahilweb/LeetCode-Solutions', 'https://github.com/shahilweb/LeetCode-Solutions', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop', '2024 - Present', 3),
('HackerRank Solutions', 'hackerrank-solutions', 'Verified Problem Solving, Core Java & SQL Solutions', 'Extensive problem-solving submissions from HackerRank covering Core Java, Object-Oriented Programming principles, complex SQL queries, and Data Structure implementations.', 'A comprehensive showcase of verified HackerRank solutions verifying skills in Object-Oriented Programming, Java Collections Framework, Exception Handling, String manipulation, and relational SQL queries.', 'Algorithms & Problem Solving', TRUE, 'https://github.com/shahilweb/HackerRank-Solutions', 'https://github.com/shahilweb/HackerRank-Solutions', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop', '2024 - Present', 4);

-- 3.1 Project Tags
INSERT INTO project_tags (project_id, tag) VALUES
(1, 'React'), (1, 'Spring Boot'), (1, 'MySQL'), (1, 'JWT Auth'), (1, 'Tailwind CSS'),
(2, 'Linux'), (2, 'Bash'), (2, 'Shell Scripting'), (2, 'SysAdmin'), (2, 'DevOps'),
(3, 'Java'), (3, 'C++'), (3, 'Data Structures'), (3, 'Algorithms'), (3, 'LeetCode'),
(4, 'Java'), (4, 'SQL'), (4, 'OOP'), (4, 'HackerRank');

-- 4. Skills
INSERT INTO skills (name, category, level, icon_name, description, featured, display_order) VALUES
('Java', 'Backend & API', 90, 'Coffee', 'Core Java, OOP, Streams API, Multithreading, Collections', TRUE, 1),
('Spring Boot', 'Backend & API', 85, 'Server', 'RESTful Web Services, Spring Security, Spring Data JPA', TRUE, 2),
('Spring Security & JWT', 'Backend & API', 82, 'Shield', 'Stateless Token Auth, Role-Based Access Control, Filters', TRUE, 3),
('REST APIs & Swagger', 'Backend & API', 88, 'FileCode2', 'API Design, DTOs, Validation, OpenAPI Documentation', TRUE, 4),
('React.js', 'Frontend', 86, 'Layers', 'Hooks, State Management, Component Architecture, Router', TRUE, 5),
('TypeScript', 'Frontend', 84, 'Code2', 'Type safety, Interfaces, Generics, Modern ESNext', TRUE, 6),
('Tailwind CSS', 'Frontend', 92, 'Palette', 'Responsive layouts, Glassmorphism, Theme Tokens, Dark Mode', TRUE, 7),
('Three.js & R3F', 'Frontend', 75, 'Boxes', '3D Viewports, WebGL Shaders, Particle Systems, 3D Geometries', TRUE, 8),
('MySQL', 'Databases', 85, 'Database', 'Relational modeling, Indexing, Complex Joins, Normalization', TRUE, 9),
('Flyway Migrations', 'Databases', 80, 'RefreshCw', 'Database version control, Automated schema migrations', FALSE, 10),
('Hibernate / JPA', 'Databases', 84, 'HardDrive', 'Entity relationships, JPQL, Criteria queries, Transactions', TRUE, 11),
('Linux & Bash', 'DevOps & Tools', 88, 'Terminal', 'System navigation, Shell scripting, Permissions, Process control', TRUE, 12),
('Git & GitHub', 'DevOps & Tools', 90, 'GitBranch', 'Branching strategies, Pull Requests, Versioning, CI actions', TRUE, 13),
('Docker', 'DevOps & Tools', 78, 'Container', 'Containerization, Multi-stage builds, Docker Compose', TRUE, 14),
('Data Structures & Algorithms', 'Core CS & Concepts', 85, 'Cpu', 'Arrays, Trees, Graphs, Sorting, Dynamic Programming', TRUE, 15),
('Object-Oriented Programming', 'Core CS & Concepts', 92, 'Box', 'Design principles (SOLID, DRY), Inheritance, Polymorphism', TRUE, 16);

-- 5. Education
INSERT INTO education (institution, degree, field, duration, status, location, grade, description, display_order) VALUES
('Integral University', 'Bachelor of Computer Applications (BCA)', 'Computer Science & Application Development', '2024 – 2027', 'Currently Pursuing (1st / 2nd Year)', 'Lucknow, Uttar Pradesh, India', 'In Progress', 'Comprehensive undergraduate program covering foundational and advanced computing disciplines, enterprise software engineering, relational database architectures, and algorithm design.', 1);

INSERT INTO education_courses (education_id, course) VALUES
(1, 'Object-Oriented Programming with Java'),
(1, 'Data Structures & Algorithms'),
(1, 'Database Management Systems (DBMS)'),
(1, 'Web Technologies & Frameworks'),
(1, 'Operating Systems & Linux Architecture'),
(1, 'Computer Networks & Security Fundamentals');

-- 6. Experience
INSERT INTO experience (title, organization, period, experience_type, location, description, display_order) VALUES
('Full-Stack Development & Academic Projects', 'Integral University / Self-Directed', '2024 – Present', 'Personal Development', 'Lucknow, India', 'Designing, architecting, and deploying full-stack web applications with Spring Boot, React, and MySQL.', 1),
('Open Source Author & Resource Creator', 'GitHub Community (@shahilweb)', '2024 – Present', 'Open Source', 'Remote', 'Authoring open-source developer documentation, guides, and curated problem-solving collections.', 2),
('Competitive Problem Solving & DSA Practice', 'LeetCode & HackerRank', '2024 – Present', 'Hackathon & Challenge', 'Online', 'Daily deliberate practice in data structures, computational logic, and algorithmic optimizations.', 3);

INSERT INTO experience_achievements (experience_id, achievement) VALUES
(1, 'Architected and developed Event-Club, a full-stack event registration and management system'),
(1, 'Implemented secure authentication pipelines using JWT, BCrypt, and Spring Security 6'),
(1, 'Created modern responsive user interfaces with React, Tailwind CSS, and Framer Motion'),
(2, 'Authored the Linux Command Guide repository detailing practical system administration workflows'),
(2, 'Published verified solution repositories for LeetCode and HackerRank computational problems'),
(3, 'Solved 350+ algorithmic challenges across arrays, binary trees, recursion, and dynamic programming'),
(3, 'Earned verification badges across Java and Problem Solving skill tracks');

-- 7. Certificates
INSERT INTO certificates (title, issuer, issue_date, credential_url, credential_id, category) VALUES
('Java Programming & Object-Oriented Fundamentals', 'HackerRank & Technical Skill Assessment', '2024', 'https://www.hackerrank.com/', 'HR-JAVA-VERIFIED', 'Software Development'),
('Problem Solving (Basic & Intermediate)', 'HackerRank', '2024', 'https://www.hackerrank.com/', 'HR-PS-VERIFIED', 'Algorithms & DSA'),
('SQL & Relational Database Queries', 'HackerRank / Technical Assessment', '2024', 'https://www.hackerrank.com/', 'HR-SQL-VERIFIED', 'Databases');

-- 8. Site Settings
INSERT INTO site_settings (site_title, site_description, enable_3d, theme_default, maintenance_mode, contact_email_notification) VALUES
('Shahil Ahamad | 3D Developer Portfolio', 'BCA Student at Integral University & Full-Stack Developer', TRUE, 'cream', FALSE, TRUE);
