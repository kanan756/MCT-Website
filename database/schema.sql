-- MCT Website MySQL Schema (Compatible with MySQL 8+ & MariaDB / phpMyAdmin)
-- Database: mct_website

CREATE TABLE IF NOT EXISTS `blogs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `title` VARCHAR(500) NOT NULL,
  `category` VARCHAR(150) DEFAULT '',
  `author` VARCHAR(150) DEFAULT 'MCT Team',
  `date` VARCHAR(50) DEFAULT '',
  `readTime` VARCHAR(50) DEFAULT '5 min read',
  `image` TEXT,
  `summary` TEXT,
  `content` LONGTEXT,
  `tags` TEXT,
  `published` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `projects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `name` VARCHAR(500) NOT NULL,
  `solutionCategory` VARCHAR(150) DEFAULT '',
  `tagline` VARCHAR(500) DEFAULT '',
  `client` VARCHAR(255) DEFAULT '',
  `industry` VARCHAR(150) DEFAULT '',
  `duration` VARCHAR(100) DEFAULT '',
  `image` TEXT,
  `summary` TEXT,
  `challenge` LONGTEXT,
  `solution` LONGTEXT,
  `results` LONGTEXT,
  `technologies` TEXT,
  `published` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `careers` (
  `id` VARCHAR(100) PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `department` VARCHAR(150) DEFAULT '',
  `location` VARCHAR(150) DEFAULT '',
  `type` VARCHAR(100) DEFAULT 'Full-time',
  `experience` VARCHAR(100) DEFAULT '',
  `summary` TEXT,
  `responsibilities` LONGTEXT,
  `requirements` LONGTEXT,
  `status` VARCHAR(50) DEFAULT 'Open',
  `createdAt` VARCHAR(50) DEFAULT '',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `applications` (
  `id` VARCHAR(100) PRIMARY KEY,
  `jobId` VARCHAR(100) DEFAULT '',
  `jobTitle` VARCHAR(255) DEFAULT '',
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(100) DEFAULT '',
  `linkedin` VARCHAR(500) DEFAULT '',
  `portfolio` VARCHAR(500) DEFAULT '',
  `experience` VARCHAR(100) DEFAULT '',
  `coverLetter` LONGTEXT,
  `resumeUrl` TEXT,
  `status` VARCHAR(50) DEFAULT 'New',
  `submittedAt` VARCHAR(50) DEFAULT '',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `comments` (
  `id` VARCHAR(100) PRIMARY KEY,
  `slug` VARCHAR(255) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `website` VARCHAR(500) DEFAULT '',
  `message` TEXT NOT NULL,
  `submittedAt` VARCHAR(50) DEFAULT '',
  `status` VARCHAR(50) DEFAULT 'Approved',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `subscribers` (
  `id` VARCHAR(100) PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `subscribedAt` VARCHAR(50) DEFAULT '',
  `status` VARCHAR(50) DEFAULT 'Active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` VARCHAR(100) PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(100) DEFAULT '',
  `company` VARCHAR(255) DEFAULT '',
  `service` VARCHAR(255) DEFAULT '',
  `subject` VARCHAR(500) DEFAULT '',
  `message` LONGTEXT NOT NULL,
  `status` VARCHAR(50) DEFAULT 'New',
  `submittedAt` VARCHAR(50) DEFAULT '',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
