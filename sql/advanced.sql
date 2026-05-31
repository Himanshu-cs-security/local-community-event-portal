USE community_event_portal;

CREATE TABLE IF NOT EXISTS feedback_audit (
  audit_id INT AUTO_INCREMENT PRIMARY KEY,
  feedback_id INT NOT NULL,
  user_id INT NULL,
  event_id INT NULL,
  rating TINYINT UNSIGNED,
  comments TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

DROP VIEW IF EXISTS upcoming_events_view;
CREATE VIEW upcoming_events_view AS
SELECT e.event_id,
       e.title,
       e.category,
       e.city,
       e.start_datetime,
       e.end_datetime,
       e.capacity,
       COUNT(r.registration_id) AS confirmed_registrations
FROM events e
LEFT JOIN registrations r ON e.event_id = r.event_id AND r.status = 'confirmed'
WHERE e.start_datetime > NOW()
GROUP BY e.event_id, e.title, e.category, e.city, e.start_datetime, e.end_datetime, e.capacity;

DROP VIEW IF EXISTS event_feedback_summary_view;
CREATE VIEW event_feedback_summary_view AS
SELECT e.event_id,
       e.title,
       COUNT(f.feedback_id) AS feedback_count,
       ROUND(AVG(f.rating), 2) AS average_rating
FROM events e
LEFT JOIN feedback f ON e.event_id = f.event_id
GROUP BY e.event_id, e.title;

DROP VIEW IF EXISTS user_engagement_view;
CREATE VIEW user_engagement_view AS
SELECT u.user_id,
       u.full_name,
       u.email,
       COUNT(DISTINCT r.event_id) AS events_registered,
       COUNT(DISTINCT f.feedback_id) AS feedback_submitted,
       (COUNT(DISTINCT r.event_id) * 2 + COUNT(DISTINCT f.feedback_id)) AS engagement_score
FROM users u
LEFT JOIN registrations r ON u.user_id = r.user_id
LEFT JOIN feedback f ON u.user_id = f.user_id
GROUP BY u.user_id, u.full_name, u.email;

DROP PROCEDURE IF EXISTS sp_register_user_for_event;
DELIMITER $$
CREATE PROCEDURE sp_register_user_for_event(
  IN p_user_id INT,
  IN p_event_id INT,
  OUT p_success TINYINT,
  OUT p_message VARCHAR(255)
)
BEGIN
  DECLARE v_capacity INT DEFAULT 0;
  DECLARE v_booked INT DEFAULT 0;

  SELECT capacity INTO v_capacity FROM events WHERE event_id = p_event_id;
  SELECT COUNT(*) INTO v_booked FROM registrations WHERE event_id = p_event_id AND status = 'confirmed';

  IF v_booked >= v_capacity THEN
    SET p_success = 0;
    SET p_message = 'Registration failed: event capacity reached.';
    LEAVE proc_end;
  END IF;

  IF EXISTS (
    SELECT 1 FROM registrations
    WHERE event_id = p_event_id AND user_id = p_user_id AND status = 'confirmed'
  ) THEN
    SET p_success = 0;
    SET p_message = 'Duplicate registration detected.';
    LEAVE proc_end;
  END IF;

  INSERT INTO registrations (event_id, user_id, status)
  VALUES (p_event_id, p_user_id, 'confirmed');

  SET p_success = 1;
  SET p_message = 'Registration completed successfully.';

  proc_end: BEGIN END;
END $$
DELIMITER ;

DROP PROCEDURE IF EXISTS sp_submit_feedback;
DELIMITER $$
CREATE PROCEDURE sp_submit_feedback(
  IN p_user_id INT,
  IN p_event_id INT,
  IN p_rating TINYINT,
  IN p_comments TEXT,
  OUT p_success TINYINT,
  OUT p_message VARCHAR(255)
)
BEGIN
  IF p_rating < 1 OR p_rating > 5 THEN
    SET p_success = 0;
    SET p_message = 'Rating must be between 1 and 5.';
    LEAVE proc_end;
  END IF;

  INSERT INTO feedback (user_id, event_id, rating, comments)
  VALUES (p_user_id, p_event_id, p_rating, p_comments);

  SET p_success = 1;
  SET p_message = 'Feedback submitted successfully.';

  proc_end: BEGIN END;
END $$
DELIMITER ;

DROP TRIGGER IF EXISTS trg_prevent_duplicate_registration;
DELIMITER $$
CREATE TRIGGER trg_prevent_duplicate_registration
BEFORE INSERT ON registrations
FOR EACH ROW
BEGIN
  IF EXISTS (
    SELECT 1 FROM registrations
    WHERE event_id = NEW.event_id
      AND user_id = NEW.user_id
      AND status = 'confirmed'
  ) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Duplicate registration attempt detected.';
  END IF;
END $$
DELIMITER ;

DROP TRIGGER IF EXISTS trg_log_feedback_submission;
DELIMITER $$
CREATE TRIGGER trg_log_feedback_submission
AFTER INSERT ON feedback
FOR EACH ROW
BEGIN
  INSERT INTO feedback_audit (feedback_id, user_id, event_id, rating, comments)
  VALUES (NEW.feedback_id, NEW.user_id, NEW.event_id, NEW.rating, NEW.comments);
END $$
DELIMITER ;
