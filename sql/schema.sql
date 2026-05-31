-- Local Community Event Portal database schema for MySQL 8.0
CREATE DATABASE IF NOT EXISTS community_event_portal;
USE community_event_portal;

CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(24),
  role ENUM('resident','organizer','admin') NOT NULL DEFAULT 'resident',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS organizers (
  organizer_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  contact_email VARCHAR(160) NOT NULL,
  contact_phone VARCHAR(24),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS events (
  event_id INT AUTO_INCREMENT PRIMARY KEY,
  organizer_id INT NOT NULL,
  title VARCHAR(180) NOT NULL,
  event_type VARCHAR(80) NOT NULL,
  category VARCHAR(80) NOT NULL,
  city VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(180) NOT NULL,
  start_datetime DATETIME NOT NULL,
  end_datetime DATETIME NOT NULL,
  capacity INT UNSIGNED NOT NULL DEFAULT 0,
  status ENUM('scheduled','cancelled','completed') NOT NULL DEFAULT 'scheduled',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (organizer_id) REFERENCES organizers(organizer_id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  INDEX idx_events_city (city),
  INDEX idx_events_start (start_datetime)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS sessions (
  session_id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  title VARCHAR(180) NOT NULL,
  speaker VARCHAR(120) NOT NULL,
  start_datetime DATETIME NOT NULL,
  end_datetime DATETIME NOT NULL,
  room VARCHAR(120) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (event_id) REFERENCES events(event_id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,
  INDEX idx_sessions_event (event_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS registrations (
  registration_id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  user_id INT NOT NULL,
  registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('confirmed','cancelled') NOT NULL DEFAULT 'confirmed',
  UNIQUE KEY unique_user_event (event_id, user_id),
  FOREIGN KEY (event_id) REFERENCES events(event_id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,
  INDEX idx_registrations_event (event_id),
  INDEX idx_registrations_user (user_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS feedback (
  feedback_id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NULL,
  user_id INT NULL,
  rating TINYINT UNSIGNED CHECK (rating BETWEEN 1 AND 5),
  comments TEXT NOT NULL,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (event_id) REFERENCES events(event_id)
    ON UPDATE CASCADE
    ON DELETE SET NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
    ON UPDATE CASCADE
    ON DELETE SET NULL,
  INDEX idx_feedback_event (event_id),
  INDEX idx_feedback_user (user_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS resources (
  resource_id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NULL,
  title VARCHAR(180) NOT NULL,
  resource_type VARCHAR(80) NOT NULL,
  url VARCHAR(255) NOT NULL,
  description TEXT,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (event_id) REFERENCES events(event_id)
    ON UPDATE CASCADE
    ON DELETE SET NULL,
  INDEX idx_resources_event (event_id)
) ENGINE=InnoDB;
