const STORAGE_KEYS = {
  events: 'community_event_portal_events',
  registrations: 'community_event_portal_registrations',
  feedback: 'community_event_portal_feedback',
  resources: 'community_event_portal_resources',
  preferences: 'community_event_portal_preferences',
  sessionUser: 'community_event_portal_session_user'
};

const DEFAULT_EVENTS = [
  {
    id: 1,
    title: 'Neighborhood Wellness Walk',
    eventType: 'Health',
    category: 'Health',
    city: 'Springfield',
    location: 'Maple Park Pavilion',
    start: '2026-08-12T09:00:00',
    end: '2026-08-12T11:00:00',
    capacity: 120,
    registered: 34,
    summary: 'A community wellness walk with refreshments and health tips.',
    details: 'Join our morning wellness walk around Maple Park. Learn breathing exercises, hydration habits, and safe outdoor movement from local wellness leaders.',
    organizer: 'Community Health Team',
    image: 'https://images.pexels.com/photos/40751/woman-running-surrounded-by-nature-40751.jpeg?auto=compress&cs=tinysrgb&w=1200',
    coordinates: { lat: 40.73061, lng: -73.935242 },
    resources: ['Wellness guide', 'Route map'],
    sessions: [
      { title: 'Opening Stretch', speaker: 'Dr. Priya Rao', time: '09:15 AM' },
      { title: 'Healthy Hydration', speaker: 'Coach Mateo', time: '10:00 AM' }
    ],
    speakers: [
      { name: 'Dr. Priya Rao', topic: 'Wellness Habits' },
      { name: 'Coach Mateo', topic: 'Active Living' }
    ]
  },
  {
    id: 2,
    title: 'Summer Art & Craft Fair',
    eventType: 'Arts',
    category: 'Arts',
    city: 'Lakeside',
    location: 'Town Square',
    start: '2026-08-20T12:00:00',
    end: '2026-08-20T16:00:00',
    capacity: 80,
    registered: 52,
    summary: 'A creative fair featuring local artisans, makers, and family activities.',
    details: 'Browse booths from local artists, discover handmade gifts, and join live crafting demonstrations in the downtown square.',
    organizer: 'Arts Council',
    image: 'https://images.pexels.com/photos/2088202/pexels-photo-2088202.jpeg?auto=compress&cs=tinysrgb&w=1200',
    coordinates: { lat: 40.729515, lng: -73.998585 },
    resources: ['Vendor map', 'Event schedule'],
    sessions: [
      { title: 'Kids Craft Workshop', speaker: 'Ava Chen', time: '12:30 PM' },
      { title: 'Live Painting', speaker: 'Rafael Ortiz', time: '02:00 PM' }
    ],
    speakers: [
      { name: 'Ava Chen', topic: 'Family Activities' },
      { name: 'Rafael Ortiz', topic: 'Creative Techniques' }
    ]
  },
  {
    id: 3,
    title: 'Outdoor Movie Night',
    eventType: 'Entertainment',
    category: 'Entertainment',
    city: 'Riverbend',
    location: 'Riverside Lawn',
    start: '2026-09-03T19:30:00',
    end: '2026-09-03T22:00:00',
    capacity: 200,
    registered: 130,
    summary: 'Family-friendly movie screening under the stars with popcorn and drinks.',
    details: 'Enjoy a film on the lawn, relax with a picnic, and participate in a short Q&A with the event team after the screening.',
    organizer: 'Parks & Recreation',
    image: 'https://images.pexels.com/photos/710544/pexels-photo-710544.jpeg?auto=compress&cs=tinysrgb&w=1200',
    coordinates: { lat: 40.741895, lng: -73.989308 },
    resources: ['Movie lineup', 'Parking map'],
    sessions: [
      { title: 'Pre-show Picnic', speaker: 'Emma Davis', time: '07:30 PM' },
      { title: 'Film Screening', speaker: 'Community Host', time: '08:00 PM' }
    ],
    speakers: [
      { name: 'Emma Davis', topic: 'Evening Planning' },
      { name: 'Community Host', topic: 'Movie Night Overview' }
    ]
  },
  {
    id: 4,
    title: 'Healthy Cooking Demo',
    eventType: 'Health',
    category: 'Health',
    city: 'Midtown',
    location: 'Community Kitchen',
    start: '2026-09-15T18:00:00',
    end: '2026-09-15T20:00:00',
    capacity: 50,
    registered: 22,
    summary: 'Interactive cooking demonstration focused on fresh community recipes.',
    details: 'Learn healthy meal prep techniques with a local chef, ask questions live, and take home recipe cards.',
    organizer: 'Healthy Living Group',
    image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=1200',
    coordinates: { lat: 40.752726, lng: -73.977229 },
    resources: ['Recipe packet', 'Nutrition guide'],
    sessions: [
      { title: 'Intro to Meal Prep', speaker: 'Chef Nina', time: '06:15 PM' },
      { title: 'Hands-on Demo', speaker: 'Chef Nina', time: '07:00 PM' }
    ],
    speakers: [
      { name: 'Chef Nina', topic: 'Healthy Recipes' }
    ]
  },
  {
    id: 5,
    title: 'Community Networking Brunch',
    eventType: 'Social',
    category: 'Social',
    city: 'Downtown',
    location: 'Elm Street Café',
    start: '2026-09-28T10:00:00',
    end: '2026-09-28T12:30:00',
    capacity: 70,
    registered: 46,
    summary: 'Mixer for neighbors, volunteers, and organizers to connect over brunch.',
    details: 'Meet fellow residents, learn about volunteer openings, and hear short community updates from local leaders.',
    organizer: 'Neighborhood Network',
    image: 'https://images.pexels.com/photos/3756523/pexels-photo-3756523.jpeg?auto=compress&cs=tinysrgb&w=1200',
    coordinates: { lat: 40.73061, lng: -73.935242 },
    resources: ['Agenda', 'Volunteer sign-up'],
    sessions: [
      { title: 'Welcome & Introductions', speaker: 'Mia Patel', time: '10:15 AM' },
      { title: 'Volunteer Opportunities', speaker: 'Noah Ramirez', time: '11:00 AM' }
    ],
    speakers: [
      { name: 'Mia Patel', topic: 'Community Building' },
      { name: 'Noah Ramirez', topic: 'Volunteer Impact' }
    ]
  }
];

const DEFAULT_RESOURCES = [
  {
    id: 1,
    title: 'Event Planning Checklist',
    type: 'Guide',
    description: 'Printable checklist for organizers to prepare a successful event.',
    link: 'https://example.com/event-checklist.pdf'
  },
  {
    id: 2,
    title: 'Guest Registration Template',
    type: 'Template',
    description: 'Download a registration form template for in-person signups.',
    link: 'https://example.com/registration-template.docx'
  },
  {
    id: 3,
    title: 'Community Health Resource Pack',
    type: 'PDF',
    description: 'Wellness tips, activity ideas, and outreach guidance.',
    link: 'https://example.com/health-resource-pack.pdf'
  }
];

class CommunityEventPortal {
  constructor() {
    this.state = {
      events: [],
      filtered: [],
      selectedEvent: null,
      preferences: { category: 'all', city: 'all' },
      dirty: false
    };

    this.elements = {};
  }

  init() {
    this.cacheElements();
    this.bindEvents();
    this.loadSessionUser();
    this.loadPreferences();
    this.loadEvents().then(() => {
      this.renderFilters();
      this.applyFilters();
      this.renderRegistrationEventOptions();
      this.renderGallery();
      this.renderResources();
      this.showSavedPreferences();
    });
    this.setupUnloadWarning();
    this.setupVideoEvents();
  }

  cacheElements() {
    this.elements = {
      categoryFilter: document.getElementById('categoryFilter'),
      cityFilter: document.getElementById('cityFilter'),
      searchInput: document.getElementById('searchInput'),
      savePreferences: document.getElementById('savePreferences'),
      clearPreferences: document.getElementById('clearPreferences'),
      preferenceSummary: document.getElementById('preferenceSummary'),
      eventList: document.getElementById('eventList'),
      regForm: document.getElementById('registrationForm'),
      regName: document.getElementById('regName'),
      regEmail: document.getElementById('regEmail'),
      regPhone: document.getElementById('regPhone'),
      regEvent: document.getElementById('regEvent'),
      regType: document.getElementById('regType'),
      regDate: document.getElementById('regDate'),
      regMessage: document.getElementById('regMessage'),
      messageCounter: document.getElementById('messageCounter'),
      feedbackForm: document.getElementById('feedbackForm'),
      feedbackMessage: document.getElementById('feedbackMessage'),
      feedbackCount: document.getElementById('feedbackCount'),
      refreshResources: document.getElementById('refreshResources'),
      resourceList: document.getElementById('resourceList'),
      findNearby: document.getElementById('findNearby'),
      geoStatus: document.getElementById('geoStatus'),
      nearbyEventsList: document.getElementById('nearbyEventsList'),
      carouselInner: document.getElementById('carouselInner'),
      galleryTable: document.getElementById('galleryTable'),
      galleryCards: document.getElementById('galleryCards'),
      alertContainer: document.getElementById('alertContainer'),
      videoStatus: document.getElementById('videoStatus'),
      introVideo: document.getElementById('introVideo')
    };
  }

  bindEvents() {
    this.elements.categoryFilter.addEventListener('change', () => this.handleFilterChange());
    this.elements.cityFilter.addEventListener('change', () => this.handleFilterChange());
    this.elements.searchInput.addEventListener('input', () => this.handleFilterChange());
    this.elements.savePreferences.addEventListener('click', () => this.savePreferences());
    this.elements.clearPreferences.addEventListener('click', () => this.clearPreferences());
    this.elements.regForm.addEventListener('submit', (event) => this.handleRegistration(event));
    this.elements.feedbackForm.addEventListener('submit', (event) => this.handleFeedback(event));
    this.elements.feedbackMessage.addEventListener('input', () => this.updateFeedbackCounter());
    this.elements.regMessage.addEventListener('input', () => this.updateMessageCounter());
    this.elements.refreshResources.addEventListener('click', () => this.renderResources(true));
    this.elements.findNearby.addEventListener('click', () => this.findNearbyEvents());
    this.elements.regForm.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => this.markDirty());
    });
    this.elements.feedbackForm.querySelectorAll('input, textarea').forEach((field) => {
      field.addEventListener('input', () => this.markDirty());
    });
    document.getElementById('contactForm')?.addEventListener('submit', (event) => this.handleContact(event));
    window.addEventListener('beforeunload', (event) => this.warnUnsavedChanges(event));
  }

  async loadEvents() {
    this.showLoading();
    try {
      const response = await fetch('data/events.json');
      if (!response.ok) {
        throw new Error('Unable to load event data');
      }
      const events = await response.json();
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.events) || 'null');
      this.state.events = stored && stored.length ? stored : events;
      if (!stored) {
        localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
      }
    } catch (error) {
      this.state.events = JSON.parse(localStorage.getItem(STORAGE_KEYS.events) || JSON.stringify(DEFAULT_EVENTS));
      this.showAlert('Could not load remote event data, using local fallback.', 'warning');
    } finally {
      this.hideLoading();
    }
  }

  loadPreferences() {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.preferences) || 'null');
    if (stored) {
      this.state.preferences = { ...this.state.preferences, ...stored };
    }
  }

  showSavedPreferences() {
    const { category, city } = this.state.preferences;
    this.elements.categoryFilter.value = category || 'all';
    this.elements.cityFilter.value = city || 'all';
    this.elements.preferenceSummary.textContent = `Saved preferences: Category = ${category}, City = ${city}`;
  }

  savePreferences() {
    this.state.preferences.category = this.elements.categoryFilter.value;
    this.state.preferences.city = this.elements.cityFilter.value;
    localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify(this.state.preferences));
    this.showAlert('Preferences saved successfully.', 'success');
    this.showSavedPreferences();
  }

  clearPreferences() {
    localStorage.removeItem(STORAGE_KEYS.preferences);
    this.state.preferences = { category: 'all', city: 'all' };
    this.showSavedPreferences();
    this.applyFilters();
    this.showAlert('Preferences cleared.', 'secondary');
  }

  renderFilters() {
    const categories = ['all', ...new Set(this.state.events.map((event) => event.category))].sort();
    const cities = ['all', ...new Set(this.state.events.map((event) => event.city))].sort();
    this.elements.categoryFilter.innerHTML = categories.map((cat) => `<option value="${cat}">${cat === 'all' ? 'All Categories' : cat}</option>`).join('');
    this.elements.cityFilter.innerHTML = cities.map((city) => `<option value="${city}">${city === 'all' ? 'All Cities' : city}</option>`).join('');
    this.showSavedPreferences();
  }

  renderEventCards() {
    const events = this.state.filtered;
    const container = this.elements.eventList;
    container.innerHTML = '';

    if (!events.length) {
      container.innerHTML = '<div class="col-12"><div class="alert alert-info">No events match your current filters.</div></div>';
      return;
    }

    events.forEach((event) => {
      const remainingSeats = Math.max(0, event.capacity - event.registered);
      const card = document.createElement('div');
      card.className = 'col-lg-4 col-md-6';
      card.innerHTML = `
        <article class="card event-card shadow-sm h-100">
          <img src="${event.image}" class="card-img-top" alt="${event.title}" />
          <div class="card-body d-flex flex-column">
            <span class="badge event-badge mb-2">${event.category}</span>
            <h5 class="card-title">${event.title}</h5>
            <p class="card-text text-muted mb-3">${event.summary}</p>
            <ul class="list-unstyled small text-secondary mb-3">
              <li><strong>City:</strong> ${event.city}</li>
              <li><strong>Location:</strong> ${event.location}</li>
              <li><strong>Starts:</strong> ${this.formatDate(event.start)}</li>
              <li><strong>Seats left:</strong> ${remainingSeats}</li>
            </ul>
            <div class="mt-auto d-flex gap-2">
              <button type="button" class="btn btn-sm btn-primary btn-details" data-event-id="${event.id}">View Details</button>
              <button type="button" class="btn btn-sm btn-outline-secondary btn-register" data-event-id="${event.id}">Register</button>
            </div>
          </div>
        </article>
      `;

      card.querySelector('.btn-details').addEventListener('click', () => this.openEventModal(event.id));
      card.querySelector('.btn-register').addEventListener('click', () => this.preselectEvent(event.id));
      card.querySelector('.card').addEventListener('dblclick', () => this.openEventModal(event.id));

      container.appendChild(card);
    });
  }

  renderRegistrationEventOptions() {
    const options = this.state.events.map((event) => {
      const remaining = event.capacity - event.registered;
      return `<option value="${event.id}">${event.title} (${event.city}) - ${remaining} seats</option>`;
    });
    this.elements.regEvent.innerHTML = `<option value="" disabled selected>Select an event</option>${options.join('')}`;
  }

  renderGallery() {
    const events = this.state.events.slice(0, 5);
    this.elements.carouselInner.innerHTML = events
      .map((event, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
          <img src="${event.image}" class="d-block w-100" alt="${event.title}">
          <div class="carousel-caption d-none d-md-block rounded-4 px-3 py-2 bg-dark bg-opacity-50">
            <h5>${event.title}</h5>
            <p>${event.summary}</p>
          </div>
        </div>
      `)
      .join('');

    this.elements.galleryTable.innerHTML = this.state.events
      .flatMap((event) => event.sessions.map((session) => `
        <tr>
          <td>${session.title}</td>
          <td>${session.speaker}</td>
          <td>${session.time}</td>
        </tr>
      `))
      .join('');

    this.elements.galleryCards.innerHTML = this.state.events
      .map((event) => `
        <div class="col-md-6">
          <article class="card gallery-card h-100 shadow-sm">
            <img src="${event.image}" class="card-img-top" alt="${event.title}" />
            <div class="card-body">
              <span class="badge bg-primary mb-2">${event.eventType}</span>
              <h5>${event.title}</h5>
              <p class="text-muted">${event.city} • ${this.formatDate(event.start)}</p>
              <p>${event.summary}</p>
            </div>
          </article>
        </div>
      `)
      .join('');
  }

  renderResources(refresh = false) {
    const resources = JSON.parse(localStorage.getItem(STORAGE_KEYS.resources) || JSON.stringify(DEFAULT_RESOURCES));
    if (!refresh) {
      localStorage.setItem(STORAGE_KEYS.resources, JSON.stringify(resources));
    }
    this.elements.resourceList.innerHTML = resources
      .map((resource) => `
        <div class="col-md-4">
          <article class="card resource-card shadow-sm h-100">
            <div class="card-body d-flex flex-column">
              <span class="badge bg-secondary mb-3">${resource.type}</span>
              <h5 class="card-title">${resource.title}</h5>
              <p class="card-text text-muted flex-grow-1">${resource.description}</p>
              <a href="${resource.link}" target="_blank" rel="noreferrer" class="btn btn-outline-primary mt-3">Open Resource</a>
            </div>
          </article>
        </div>
      `)
      .join('');
  }

  renderAlert(message, type = 'info') {
    return `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${message}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>`;
  }

  showAlert(message, type = 'info') {
    this.elements.alertContainer.innerHTML = this.renderAlert(message, type);
  }

  showLoading() {
    document.getElementById('loadingSpinner').classList.remove('d-none');
  }

  hideLoading() {
    document.getElementById('loadingSpinner').classList.add('d-none');
  }

  handleFilterChange() {
    this.applyFilters();
    this.markDirty();
  }

  applyFilters() {
    const category = this.elements.categoryFilter.value;
    const city = this.elements.cityFilter.value;
    const query = this.elements.searchInput.value.trim().toLowerCase();

    this.state.filtered = this.state.events.filter((event) => {
      const matchesCategory = category === 'all' || event.category === category;
      const matchesCity = city === 'all' || event.city === city;
      const text = `${event.title} ${event.summary} ${event.city} ${event.location} ${event.sessions.map((session) => session.title).join(' ')}`.toLowerCase();
      const matchesSearch = query === '' || text.includes(query);
      return matchesCategory && matchesCity && matchesSearch;
    });

    this.renderEventCards();
  }

  openEventModal(eventId) {
    const event = this.state.events.find((item) => item.id === eventId);
    if (!event) {
      return;
    }

    this.state.selectedEvent = event;
    document.getElementById('eventModalLabel').textContent = event.title;
    document.getElementById('modalCategory').textContent = `${event.category} • ${event.city}`;
    document.getElementById('modalImage').src = event.image;
    document.getElementById('modalImage').alt = event.title;
    document.getElementById('modalDescription').textContent = event.details;
    document.getElementById('modalLocation').textContent = event.location;
    document.getElementById('modalOrganizer').textContent = event.organizer;
    document.getElementById('modalWhen').textContent = `${this.formatDate(event.start)} - ${this.formatDate(event.end)}`;
    document.getElementById('modalSeats').textContent = `${Math.max(0, event.capacity - event.registered)} seats left`;
    document.getElementById('modalSessions').innerHTML = event.sessions
      .map((session) => `<li><strong>${session.title}</strong> — ${session.speaker} (${session.time})</li>`)
      .join('');
    document.getElementById('modalSpeakers').innerHTML = event.speakers
      .map((speaker) => `<li><strong>${speaker.name}</strong> — ${speaker.topic}</li>`)
      .join('');

    const registerButton = document.getElementById('modalRegisterButton');
    registerButton.disabled = event.registered >= event.capacity;
    registerButton.textContent = event.registered >= event.capacity ? 'Fully Booked' : 'Register';
    registerButton.onclick = () => this.preselectEvent(event.id);

    const modal = new bootstrap.Modal(document.getElementById('eventModal'));
    modal.show();
  }

  preselectEvent(eventId) {
    this.elements.regEvent.value = eventId;
    this.markDirty();
    this.showAlert('Event pre-selected for registration. Fill the remaining details to confirm.', 'success');
  }

  handleRegistration(event) {
    event.preventDefault();

    const name = this.elements.regName.value.trim();
    const email = this.elements.regEmail.value.trim();
    const phone = this.elements.regPhone.value.trim();
    const eventId = Number(this.elements.regEvent.value);
    const eventType = this.elements.regType.value;
    const date = this.elements.regDate.value;
    const message = this.elements.regMessage.value.trim();

    if (!name || !email || !phone || !eventId || !date || !message) {
      this.showAlert('Please complete all required registration fields.', 'danger');
      return;
    }

    const targetEvent = this.state.events.find((item) => item.id === eventId);
    if (!targetEvent) {
      this.showAlert('Selected event not found. Please choose another event.', 'danger');
      return;
    }

    if (targetEvent.registered >= targetEvent.capacity) {
      this.showAlert('Registration failed: event is fully booked.', 'warning');
      return;
    }

    const registration = {
      registrationId: this.generateId(),
      eventId,
      name,
      email,
      phone,
      eventType,
      eventDate: date,
      message,
      registeredAt: new Date().toISOString()
    };

    this.addRegistration(registration);
    targetEvent.registered += 1;
    this.saveEvents();
    this.renderEventCards();
    this.renderRegistrationEventOptions();
    this.saveSessionUser({ name, email, phone });
    this.clearFormState();
    this.elements.regForm.reset();
    this.elements.messageCounter.textContent = '0 / 500 characters';
    this.showAlert('Registration successful! Your spot is confirmed.', 'success');
  }

  addRegistration(registration) {
    const registrations = JSON.parse(localStorage.getItem(STORAGE_KEYS.registrations) || '[]');
    registrations.push(registration);
    localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(registrations));
  }

  handleFeedback(event) {
    event.preventDefault();

    const name = document.getElementById('feedbackName').value.trim();
    const email = document.getElementById('feedbackEmail').value.trim();
    const message = this.elements.feedbackMessage.value.trim();

    if (!name || !email || !message) {
      this.showAlert('Please fill in all feedback fields before submitting.', 'danger');
      return;
    }

    const feedback = {
      feedbackId: this.generateId(),
      name,
      email,
      message,
      submittedAt: new Date().toISOString()
    };

    const feedbackList = JSON.parse(localStorage.getItem(STORAGE_KEYS.feedback) || '[]');
    feedbackList.push(feedback);
    localStorage.setItem(STORAGE_KEYS.feedback, JSON.stringify(feedbackList));
    this.clearFormState();
    this.showAlert('Thank you for your feedback!', 'success');
    this.elements.feedbackForm.reset();
    this.elements.feedbackCount.textContent = '0';
  }

  handleContact(event) {
    event.preventDefault();
    this.showAlert('Your message was sent successfully. We will respond shortly.', 'success');
    event.target.reset();
    this.clearFormState();
  }

  updateMessageCounter() {
    const length = this.elements.regMessage.value.length;
    this.elements.messageCounter.textContent = `${length} / 500 characters`;
  }

  updateFeedbackCounter() {
    this.elements.feedbackCount.textContent = String(this.elements.feedbackMessage.value.length);
  }

  findNearbyEvents() {
    if (!navigator.geolocation) {
      this.geoStatus.textContent = 'Geolocation is not supported by your browser.';
      return;
    }

    this.geoStatus.textContent = 'Finding nearby events...';
    navigator.geolocation.getCurrentPosition(
      (position) => this.handleGeoSuccess(position),
      (error) => this.handleGeoError(error),
      { enableHighAccuracy: true, timeout: 12000 }
    );
  }

  handleGeoSuccess(position) {
    const { latitude, longitude } = position.coords;
    this.geoStatus.textContent = `Latitude: ${latitude.toFixed(4)}, Longitude: ${longitude.toFixed(4)}`;
    const nearby = this.state.events.filter((event) => {
      const distance = this.calculateDistance(latitude, longitude, event.coordinates.lat, event.coordinates.lng);
      return distance <= 30;
    });

    if (!nearby.length) {
      this.nearbyEventsList.innerHTML = '<div class="alert alert-info">No nearby events were found within 30 km.</div>';
      return;
    }

    this.nearbyEventsList.innerHTML = `
      <div class="alert alert-success">Found ${nearby.length} nearby event(s):</div>
      <ul class="list-group">${nearby
        .map((event) => `<li class="list-group-item d-flex justify-content-between align-items-center"><span>${event.title} (${event.city})</span><span class="badge bg-primary rounded-pill">${this.calculateDistance(latitude, longitude, event.coordinates.lat, event.coordinates.lng).toFixed(1)} km</span></li>`)
        .join('')}</ul>
    `;
  }

  handleGeoError(error) {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        this.geoStatus.textContent = 'Permission denied. Please allow geolocation access to find nearby events.';
        break;
      case error.POSITION_UNAVAILABLE:
        this.geoStatus.textContent = 'Location unavailable. Please try again in a different spot.';
        break;
      case error.TIMEOUT:
        this.geoStatus.textContent = 'Geolocation timed out. Please retry.';
        break;
      default:
        this.geoStatus.textContent = 'An unknown geolocation error occurred.';
    }
  }

  calculateDistance(lat1, lng1, lat2, lng2) {
    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  setupUnloadWarning() {
    window.addEventListener('beforeunload', (event) => this.warnUnsavedChanges(event));
  }

  warnUnsavedChanges(event) {
    if (this.state.dirty) {
      event.preventDefault();
      event.returnValue = ''; // Standard message may be displayed by browser
    }
  }

  markDirty() {
    this.state.dirty = true;
  }

  clearFormState() {
    this.state.dirty = false;
    sessionStorage.setItem(STORAGE_KEYS.sessionUser, JSON.stringify({
      name: this.elements.regName.value,
      email: this.elements.regEmail.value,
      phone: this.elements.regPhone.value
    }));
  }

  saveSessionUser(user) {
    sessionStorage.setItem(STORAGE_KEYS.sessionUser, JSON.stringify(user));
  }

  loadSessionUser() {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEYS.sessionUser) || 'null');
    if (saved) {
      this.elements.regName.value = saved.name || '';
      this.elements.regEmail.value = saved.email || '';
      this.elements.regPhone.value = saved.phone || '';
    }
  }

  generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  addEvent(eventData) {
    this.state.events.push(eventData);
    this.saveEvents();
    this.renderFilters();
    this.applyFilters();
    this.renderRegistrationEventOptions();
    this.showAlert('New event added successfully.', 'success');
  }

  saveEvents() {
    localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(this.state.events));
  }

  formatDate(value) {
    const date = new Date(value);
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  }

  setupVideoEvents() {
    this.elements.introVideo.addEventListener('canplaythrough', () => {
      this.elements.videoStatus.textContent = 'Video is ready to play.';
    });
    this.elements.introVideo.addEventListener('error', () => {
      this.elements.videoStatus.textContent = 'Unable to load the video. Please try again later.';
    });
  }
}

window.addEventListener('DOMContentLoaded', () => new CommunityEventPortal().init());
