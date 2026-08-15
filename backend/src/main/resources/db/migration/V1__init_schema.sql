-- =========================================================
-- V1__init_schema.sql: Initial Normalized Schema for Portfolio
-- =========================================================

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'ROLE_ADMIN',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Profile Table
CREATE TABLE IF NOT EXISTS profiles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    tagline VARCHAR(255) NOT NULL,
    headline VARCHAR(255),
    bio TEXT NOT NULL,
    about_story TEXT,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    location VARCHAR(150) NOT NULL,
    university VARCHAR(150) NOT NULL,
    degree VARCHAR(150) NOT NULL,
    duration VARCHAR(50) NOT NULL,
    github_url VARCHAR(255),
    linkedin_url VARCHAR(255),
    instagram_url VARCHAR(255),
    avatar_url VARCHAR(255),
    resume_url VARCHAR(255),
    is_open_to_work BOOLEAN DEFAULT TRUE,
    years_of_experience VARCHAR(50),
    projects_completed VARCHAR(50),
    problem_solving_count VARCHAR(50),
    cgpa VARCHAR(50),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    tagline VARCHAR(255),
    description TEXT NOT NULL,
    long_description TEXT,
    category VARCHAR(80) NOT NULL,
    featured BOOLEAN DEFAULT FALSE,
    github_url VARCHAR(255) NOT NULL,
    live_url VARCHAR(255),
    image_url VARCHAR(255),
    project_date VARCHAR(50),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3.1 Project Tags Table (Many-to-One)
CREATE TABLE IF NOT EXISTS project_tags (
    project_id BIGINT NOT NULL,
    tag VARCHAR(50) NOT NULL,
    CONSTRAINT fk_project_tag FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE
);

-- 3.2 Project Highlights Table
CREATE TABLE IF NOT EXISTS project_highlights (
    project_id BIGINT NOT NULL,
    highlight VARCHAR(255) NOT NULL,
    CONSTRAINT fk_project_highlight FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE
);

-- 4. Skills Table
CREATE TABLE IF NOT EXISTS skills (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    category VARCHAR(80) NOT NULL,
    level INT NOT NULL DEFAULT 80,
    icon_name VARCHAR(80) DEFAULT 'Code2',
    description VARCHAR(255),
    featured BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Education Table
CREATE TABLE IF NOT EXISTS education (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    institution VARCHAR(150) NOT NULL,
    degree VARCHAR(150) NOT NULL,
    field VARCHAR(150) NOT NULL,
    duration VARCHAR(80) NOT NULL,
    status VARCHAR(80) NOT NULL,
    location VARCHAR(100) NOT NULL,
    grade VARCHAR(50),
    description TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5.1 Education Courses Table
CREATE TABLE IF NOT EXISTS education_courses (
    education_id BIGINT NOT NULL,
    course VARCHAR(100) NOT NULL,
    CONSTRAINT fk_education_course FOREIGN KEY (education_id) REFERENCES education (id) ON DELETE CASCADE
);

-- 6. Experience & Milestones Table
CREATE TABLE IF NOT EXISTS experience (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    organization VARCHAR(150) NOT NULL,
    period VARCHAR(80) NOT NULL,
    experience_type VARCHAR(80) NOT NULL,
    location VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6.1 Experience Achievements Table
CREATE TABLE IF NOT EXISTS experience_achievements (
    experience_id BIGINT NOT NULL,
    achievement VARCHAR(255) NOT NULL,
    CONSTRAINT fk_experience_achievement FOREIGN KEY (experience_id) REFERENCES experience (id) ON DELETE CASCADE
);

-- 7. Certificates Table
CREATE TABLE IF NOT EXISTS certificates (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    issuer VARCHAR(150) NOT NULL,
    issue_date VARCHAR(50) NOT NULL,
    credential_url VARCHAR(255),
    credential_id VARCHAR(100),
    category VARCHAR(80),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. Site Settings Table
CREATE TABLE IF NOT EXISTS site_settings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    site_title VARCHAR(150) NOT NULL,
    site_description VARCHAR(255),
    enable_3d BOOLEAN DEFAULT TRUE,
    theme_default VARCHAR(20) DEFAULT 'cream',
    maintenance_mode BOOLEAN DEFAULT FALSE,
    contact_email_notification BOOLEAN DEFAULT TRUE
);
