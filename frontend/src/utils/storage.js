// LocalStorage keys
const KEYS = {
  TRIPS: 'voyager-saved-trips',
  FAVORITES: 'voyager-favorites',
  RECENT_SEARCHES: 'voyager-recent-searches',
  SEARCH_HISTORY: 'voyager-search-history',
  USER: 'voyager-user-session'
};

export const storage = {
  // SAVED TRIPS
  getTrips() {
    try {
      const data = localStorage.getItem(KEYS.TRIPS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveTrip(trip) {
    const trips = this.getTrips();
    // Add unique ID and timestamp if not present
    const newTrip = {
      id: trip.id || `trip_${Date.now()}`,
      timestamp: trip.timestamp || new Date().toISOString(),
      ...trip
    };
    trips.unshift(newTrip); // latest first
    localStorage.setItem(KEYS.TRIPS, JSON.stringify(trips));
    return newTrip;
  },

  deleteTrip(tripId) {
    const trips = this.getTrips();
    const filtered = trips.filter(t => t.id !== tripId);
    localStorage.setItem(KEYS.TRIPS, JSON.stringify(filtered));
  },

  updateTrip(tripId, updatedFields) {
    const trips = this.getTrips();
    const updated = trips.map(t => (t.id === tripId ? { ...t, ...updatedFields } : t));
    localStorage.setItem(KEYS.TRIPS, JSON.stringify(updated));
  },

  // FAVORITE CITIES
  getFavorites() {
    try {
      const data = localStorage.getItem(KEYS.FAVORITES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  isFavorite(cityId) {
    return this.getFavorites().includes(cityId);
  },

  toggleFavorite(cityId) {
    const favorites = this.getFavorites();
    let newFavs;
    if (favorites.includes(cityId)) {
      newFavs = favorites.filter(id => id !== cityId);
    } else {
      newFavs = [...favorites, cityId];
    }
    localStorage.setItem(KEYS.FAVORITES, JSON.stringify(newFavs));
    return newFavs;
  },

  // RECENT SEARCH CONTEXTS
  getRecentSearches() {
    try {
      const data = localStorage.getItem(KEYS.RECENT_SEARCHES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  addRecentSearch(query) {
    if (!query || typeof query !== 'string') return;
    const cleanQuery = query.trim();
    if (!cleanQuery) return;

    let searches = this.getRecentSearches();
    // Remove duplication and cap size to 6
    searches = [cleanQuery, ...searches.filter(s => s.toLowerCase() !== cleanQuery.toLowerCase())];
    searches = searches.slice(0, 6);
    localStorage.setItem(KEYS.RECENT_SEARCHES, JSON.stringify(searches));
  },

  clearRecentSearches() {
    localStorage.removeItem(KEYS.RECENT_SEARCHES);
  },

  // DETAILED SEARCH HISTORY FOR STATS
  getSearchHistory() {
    try {
      const data = localStorage.getItem(KEYS.SEARCH_HISTORY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  addSearchHistory(searchObj) {
    const history = this.getSearchHistory();
    const entry = {
      timestamp: new Date().toISOString(),
      ...searchObj
    };
    history.unshift(entry);
    // Cap history size to 30
    localStorage.setItem(KEYS.SEARCH_HISTORY, JSON.stringify(history.slice(0, 30)));
  },

  // MOCK USER SESSIONS
  getUser() {
    try {
      const data = localStorage.getItem(KEYS.USER);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  setUser(user) {
    if (user) {
      localStorage.setItem(KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.USER);
    }
  }
};
