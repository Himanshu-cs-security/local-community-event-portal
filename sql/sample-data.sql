USE community_event_portal;

INSERT INTO organizers (name, contact_email, contact_phone, description)
VALUES
  ('Community Health Team', 'health@community.org', '555-0100', 'Neighborhood wellness events and outreach'),
  ('Arts Council', 'arts@community.org', '555-0110', 'Creative programs and local artisan support'),
  ('Parks & Recreation', 'parks@community.org', '555-0120', 'Recreation events and outdoor activities'),
  ('Healthy Living Group', 'healthy@community.org', '555-0130', 'Nutrition and culinary education for residents'),
  ('Neighborhood Network', 'network@community.org', '555-0140', 'Community volunteer coordination and introductions');

INSERT INTO users (full_name, email, phone, role)
VALUES
  ('Mia Patel', 'mia.patel@example.com', '555-0130', 'resident'),
  ('Noah Ramirez', 'noah.ramirez@example.com', '555-0140', 'resident'),
  ('Ava Chen', 'ava.chen@example.com', '555-0150', 'organizer'),
  ('Kofi Mensah', 'kofi.mensah@example.com', '555-0160', 'resident'),
  ('Sophia Lee', 'sophia.lee@example.com', '555-0170', 'resident');

INSERT INTO events (organizer_id, title, event_type, category, city, description, location, start_datetime, end_datetime, capacity, status)
VALUES
  (1, 'Neighborhood Wellness Walk', 'Health', 'Health', 'Springfield', 'A community wellness walk with refreshments and health tips.', 'Maple Park Pavilion', '2026-08-12 09:00:00', '2026-08-12 11:00:00', 120, 'scheduled'),
  (2, 'Summer Art & Craft Fair', 'Arts', 'Arts', 'Lakeside', 'A creative fair featuring local artisans, makers, and family activities.', 'Town Square', '2026-08-20 12:00:00', '2026-08-20 16:00:00', 80, 'scheduled'),
  (3, 'Outdoor Movie Night', 'Entertainment', 'Entertainment', 'Riverbend', 'Family-friendly movie screening under the stars with popcorn and drinks.', 'Riverside Lawn', '2026-09-03 19:30:00', '2026-09-03 22:00:00', 200, 'scheduled'),
  (4, 'Healthy Cooking Demo', 'Health', 'Health', 'Midtown', 'Interactive cooking demonstration focused on fresh community recipes.', 'Community Kitchen', '2026-09-15 18:00:00', '2026-09-15 20:00:00', 50, 'scheduled'),
  (5, 'Community Networking Brunch', 'Social', 'Social', 'Downtown', 'Mixer for neighbors, volunteers, and organizers to connect over brunch.', 'Elm Street Café', '2026-09-28 10:00:00', '2026-09-28 12:30:00', 70, 'scheduled');

INSERT INTO sessions (event_id, title, speaker, start_datetime, end_datetime, room)
VALUES
  (1, 'Opening Stretch', 'Dr. Priya Rao', '2026-08-12 09:15:00', '2026-08-12 09:45:00', 'Main Pavilion'),
  (1, 'Healthy Hydration', 'Coach Mateo', '2026-08-12 10:00:00', '2026-08-12 10:30:00', 'Garden Gazebo'),
  (2, 'Kids Craft Workshop', 'Ava Chen', '2026-08-20 12:30:00', '2026-08-20 13:30:00', 'Market Hall'),
  (2, 'Live Painting Demo', 'Rafael Ortiz', '2026-08-20 14:00:00', '2026-08-20 15:00:00', 'Main Stage'),
  (3, 'Pre-show Picnic', 'Emma Davis', '2026-09-03 19:30:00', '2026-09-03 20:00:00', 'Lawn Area'),
  (3, 'Movie Screening', 'Community Host', '2026-09-03 20:00:00', '2026-09-03 22:00:00', 'Riverside Lawn'),
  (4, 'Intro to Meal Prep', 'Chef Nina', '2026-09-15 18:15:00', '2026-09-15 18:45:00', 'Kitchen Studio'),
  (4, 'Hands-on Cooking', 'Chef Nina', '2026-09-15 19:00:00', '2026-09-15 19:45:00', 'Kitchen Studio'),
  (5, 'Welcome & Introductions', 'Mia Patel', '2026-09-28 10:15:00', '2026-09-28 10:45:00', 'Brunch Hall'),
  (5, 'Volunteer Opportunities', 'Noah Ramirez', '2026-09-28 11:00:00', '2026-09-28 11:45:00', 'Brunch Hall');

INSERT INTO registrations (event_id, user_id, status)
VALUES
  (1, 1, 'confirmed'),
  (1, 2, 'confirmed'),
  (2, 1, 'confirmed'),
  (3, 4, 'confirmed'),
  (5, 5, 'confirmed');

INSERT INTO feedback (event_id, user_id, rating, comments)
VALUES
  (1, 1, 5, 'Loved the wellness walk and the refreshments were great.'),
  (2, 2, 4, 'The craft fair had a lovely atmosphere and good vendor variety.'),
  (4, 5, 5, 'Chef Nina delivered a fantastic cooking demo with practical tips.'),
  (5, 4, 4, 'Brunch networking was a great way to meet new neighbors.');

INSERT INTO resources (event_id, title, resource_type, url, description)
VALUES
  (1, 'Wellness Guide PDF', 'PDF', 'https://example.com/wellness-guide.pdf', 'Printable guide for event participants.'),
  (2, 'Vendor Map', 'Document', 'https://example.com/vendor-map.pdf', 'Floor plan and booth positions for fair attendees.'),
  (3, 'Movie Night Checklist', 'Guide', 'https://example.com/movie-checklist.pdf', 'Preparation checklist for outdoor movie events.'),
  (4, 'Recipe Packet', 'PDF', 'https://example.com/recipe-packet.pdf', 'Healthy recipes and ingredient list.'),
  (5, 'Volunteer Sign-up Sheet', 'Template', 'https://example.com/volunteer-sheet.docx', 'Registration form for event volunteers.');
