-- Query 1: User Upcoming Events
-- Select confirmed event registrations where event begins in the future.
SELECT u.full_name, u.email, e.title AS event_title, e.start_datetime
FROM registrations r
JOIN users u ON r.user_id = u.user_id
JOIN events e ON r.event_id = e.event_id
WHERE r.status = 'confirmed'
  AND e.start_datetime > NOW()
ORDER BY e.start_datetime;

-- Query 2: Top Rated Events
-- List events by average rating, highest first.
SELECT e.event_id, e.title, ROUND(AVG(f.rating), 2) AS avg_rating, COUNT(f.feedback_id) AS feedback_count
FROM events e
JOIN feedback f ON e.event_id = f.event_id
GROUP BY e.event_id, e.title
HAVING feedback_count >= 1
ORDER BY avg_rating DESC, feedback_count DESC;

-- Query 3: Inactive Users
-- Find residents who have no confirmed registrations.
SELECT u.user_id, u.full_name, u.email, u.role
FROM users u
LEFT JOIN registrations r ON u.user_id = r.user_id AND r.status = 'confirmed'
WHERE r.registration_id IS NULL
  AND u.role = 'resident';

-- Query 4: Peak Session Hours
-- Determine the busiest session start hours.
SELECT HOUR(start_datetime) AS session_hour, COUNT(*) AS session_count
FROM sessions
GROUP BY session_hour
ORDER BY session_count DESC;

-- Query 5: Most Active Cities
-- Count events by city.
SELECT city, COUNT(*) AS event_count
FROM events
GROUP BY city
ORDER BY event_count DESC;

-- Query 6: Event Resource Summary
-- Show total resources available for each event.
SELECT e.event_id, e.title, COUNT(r.resource_id) AS resources_available
FROM events e
LEFT JOIN resources r ON e.event_id = r.event_id
GROUP BY e.event_id, e.title;

-- Query 7: Low Feedback Alerts
-- Events with fewer than two feedback submissions.
SELECT e.event_id, e.title, COUNT(f.feedback_id) AS feedback_count
FROM events e
LEFT JOIN feedback f ON e.event_id = f.event_id
GROUP BY e.event_id, e.title
HAVING feedback_count < 2;

-- Query 8: Sessions per Upcoming Event
-- Count upcoming sessions grouped by event.
SELECT e.event_id, e.title, COUNT(s.session_id) AS session_count
FROM events e
JOIN sessions s ON e.event_id = s.event_id
WHERE e.start_datetime > NOW()
GROUP BY e.event_id, e.title;

-- Query 9: Organizer Event Summary
-- Aggregate events created by each organizer.
SELECT o.organizer_id, o.name, COUNT(e.event_id) AS events_managed
FROM organizers o
LEFT JOIN events e ON o.organizer_id = e.organizer_id
GROUP BY o.organizer_id, o.name;

-- Query 10: Feedback Gap
-- Identify events that have registrations but no feedback.
SELECT e.event_id, e.title, COUNT(r.registration_id) AS registrations
FROM events e
JOIN registrations r ON e.event_id = r.event_id
LEFT JOIN feedback f ON e.event_id = f.event_id
WHERE f.feedback_id IS NULL
GROUP BY e.event_id, e.title;

-- Query 11: Daily New User Count
-- Count how many users joined each day.
SELECT DATE(created_at) AS signup_date, COUNT(*) AS new_users
FROM users
GROUP BY signup_date
ORDER BY signup_date DESC;

-- Query 12: Event with Maximum Sessions
-- Determine which event has the most sessions.
SELECT e.event_id, e.title, COUNT(s.session_id) AS session_count
FROM events e
JOIN sessions s ON e.event_id = s.event_id
GROUP BY e.event_id, e.title
ORDER BY session_count DESC
LIMIT 1;

-- Query 13: Average Rating per City
-- Compute average feedback rating for each city.
SELECT e.city, ROUND(AVG(f.rating), 2) AS average_rating
FROM events e
JOIN feedback f ON e.event_id = f.event_id
GROUP BY e.city
ORDER BY average_rating DESC;

-- Query 14: Most Registered Events
-- Find events with the highest confirmed registration counts.
SELECT e.event_id, e.title, COUNT(r.registration_id) AS confirmed_registrations
FROM events e
JOIN registrations r ON e.event_id = r.event_id
WHERE r.status = 'confirmed'
GROUP BY e.event_id, e.title
ORDER BY confirmed_registrations DESC;

-- Query 15: Event Session Time Conflict
-- Detect overlapping sessions within the same event.
SELECT s1.event_id, e.title, s1.session_id AS first_session, s2.session_id AS overlapping_session,
       s1.start_datetime AS first_start, s1.end_datetime AS first_end,
       s2.start_datetime AS second_start, s2.end_datetime AS second_end
FROM sessions s1
JOIN sessions s2 ON s1.event_id = s2.event_id AND s1.session_id < s2.session_id
JOIN events e ON s1.event_id = e.event_id
WHERE s1.start_datetime < s2.end_datetime
  AND s2.start_datetime < s1.end_datetime;

-- Query 16: Unregistered Active Users
-- Residents who have provided feedback but never registered.
SELECT u.user_id, u.full_name, u.email
FROM users u
JOIN feedback f ON u.user_id = f.user_id
LEFT JOIN registrations r ON u.user_id = r.user_id
WHERE r.registration_id IS NULL
  AND u.role = 'resident'
GROUP BY u.user_id, u.full_name, u.email;

-- Query 17: Multi-Session Speakers
-- Speakers who appear in multiple sessions.
SELECT speaker, COUNT(*) AS session_count
FROM sessions
GROUP BY speaker
HAVING session_count > 1;

-- Query 18: Resource Availability Check
-- List events with no linked resources.
SELECT e.event_id, e.title
FROM events e
LEFT JOIN resources r ON e.event_id = r.event_id
GROUP BY e.event_id, e.title
HAVING COUNT(r.resource_id) = 0;

-- Query 19: Completed Events with Feedback Summary
-- Feedback totals for completed events.
SELECT e.event_id, e.title, COUNT(f.feedback_id) AS feedback_count, ROUND(AVG(f.rating), 2) AS avg_rating
FROM events e
LEFT JOIN feedback f ON e.event_id = f.event_id
WHERE e.status = 'completed'
GROUP BY e.event_id, e.title;

-- Query 20: User Engagement Index
-- Engagement score based on registrations and feedback.
SELECT u.user_id, u.full_name,
       COUNT(DISTINCT r.event_id) AS events_registered,
       COUNT(DISTINCT f.feedback_id) AS feedback_submitted,
       (COUNT(DISTINCT r.event_id) * 2 + COUNT(DISTINCT f.feedback_id)) AS engagement_score
FROM users u
LEFT JOIN registrations r ON u.user_id = r.user_id
LEFT JOIN feedback f ON u.user_id = f.user_id
GROUP BY u.user_id, u.full_name
ORDER BY engagement_score DESC;

-- Query 21: Top Feedback Providers
-- Users with the most feedback entries.
SELECT u.user_id, u.full_name, COUNT(f.feedback_id) AS total_feedback
FROM users u
JOIN feedback f ON u.user_id = f.user_id
GROUP BY u.user_id, u.full_name
ORDER BY total_feedback DESC;

-- Query 22: Duplicate Registrations Check
-- Identify any duplicate registration attempts despite unique constraint.
SELECT event_id, user_id, COUNT(*) AS duplicate_count
FROM registrations
GROUP BY event_id, user_id
HAVING duplicate_count > 1;

-- Query 23: Registration Trends
-- Daily registration counts.
SELECT DATE(registered_at) AS registration_date, COUNT(*) AS registrations
FROM registrations
GROUP BY registration_date
ORDER BY registration_date DESC;

-- Query 24: Average Session Duration per Event
-- Compute average session time per event.
SELECT s.event_id, e.title,
       ROUND(AVG(TIMESTAMPDIFF(MINUTE, s.start_datetime, s.end_datetime)), 2) AS avg_duration_minutes
FROM sessions s
JOIN events e ON s.event_id = e.event_id
GROUP BY s.event_id, e.title;

-- Query 25: Events Without Sessions
-- Events that have no scheduled sessions.
SELECT e.event_id, e.title
FROM events e
LEFT JOIN sessions s ON e.event_id = s.event_id
GROUP BY e.event_id, e.title
HAVING COUNT(s.session_id) = 0;

-- Query 26: Upcoming Events by City
-- Count future events grouped by city.
SELECT city, COUNT(*) AS upcoming_events
FROM events
WHERE start_datetime > NOW()
GROUP BY city
ORDER BY upcoming_events DESC;
