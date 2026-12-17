import { INITIAL_PROPERTIES, PROPERTY_STATUS } from '../data/properties';

const STORAGE_KEY = 'ab_real_estate_properties';

function loadProperties() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback cleanly to initial demo dataset
  }
  return INITIAL_PROPERTIES;
}

function saveProperties(list) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota issues in private browsing
  }
}

export const propertyService = {
  /**
   * Fetch all public-facing properties matching optional filters.
   */
  listPublicProperties({
    query = '',
    category = 'All',
    location = 'All',
    priceRange = 'All',
    purpose = 'All',
  } = {}) {
    return loadProperties().filter((item) => {
      if (item.status === PROPERTY_STATUS.SOLD) {
        return false;
      }

      if (purpose !== 'All' && item.purpose !== purpose) {
        return false;
      }

      if (category !== 'All' && item.category !== category) {
        return false;
      }

      if (location !== 'All' && item.location !== location) {
        return false;
      }

      if (priceRange === 'under-2cr' && item.pricePKR >= 20000000) {
        return false;
      }
      if (priceRange === '2cr-4cr' && (item.pricePKR < 20000000 || item.pricePKR > 40000000)) {
        return false;
      }
      if (priceRange === 'above-4cr' && item.pricePKR <= 40000000) {
        return false;
      }

      if (query.trim()) {
        const needle = query.trim().toLowerCase();
        const haystack =
          `${item.title} ${item.location} ${item.sector} ${item.category} ${item.size}`.toLowerCase();
        if (!haystack.includes(needle)) {
          return false;
        }
      }

      return true;
    });
  },

  listAllProperties() {
    return loadProperties();
  },

  createProperty(payload) {
    const current = loadProperties();
    const created = {
      id: `prop-${Date.now()}`,
      city: 'Lahore',
      sizeSqFt: payload.sizeSqFt || 'Custom Size',
      isDemoPrice: true,
      isFeatured: Boolean(payload.isFeatured),
      status: payload.status || PROPERTY_STATUS.AVAILABLE,
      image: payload.image || '/images/dha-lahore.jpg',
      highlights: payload.highlights || ['Prime Location', 'Verified Advisory'],
      ...payload,
    };
    const next = [created, ...current];
    saveProperties(next);
    return next;
  },

  updatePropertyStatus(id, status) {
    const next = loadProperties().map((item) =>
      item.id === id ? { ...item, status } : item
    );
    saveProperties(next);
    return next;
  },

  deleteProperty(id) {
    const next = loadProperties().filter((item) => item.id !== id);
    saveProperties(next);
    return next;
  },
};
