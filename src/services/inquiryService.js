const STORAGE_KEY = 'ab_real_estate_inquiries';

const INITIAL_DEMO_INQUIRIES = [
  {
    id: 'inq-demo-1',
    fullName: 'Usman Tariq',
    phone: '0300 0000000',
    propertyInterest: 'Residential Plot',
    preferredLocation: 'DHA Lahore',
    message: 'Looking for a 10 Marla possession plot option in DHA Lahore Phase 6 or 7.',
    submittedAt: '2026-12-01T11:30:00.000Z',
    status: 'New',
  },
  {
    id: 'inq-demo-2',
    fullName: 'Ayesha Kamran',
    phone: '0321 0000000',
    propertyInterest: 'Houses for Sale',
    preferredLocation: 'Al-Rehman Garden',
    message: 'Interested in visiting 5 Marla and 10 Marla modern houses in Al-Rehman Garden Phase 2.',
    submittedAt: '2026-11-30T15:45:00.000Z',
    status: 'Contacted',
  },
  {
    id: 'inq-demo-3',
    fullName: 'Faisal Mahmood',
    phone: '0333 0000000',
    propertyInterest: 'Commercial Plot',
    preferredLocation: 'DHA Lahore',
    message: 'Please share commercial investment plots and expected rental yield details.',
    submittedAt: '2026-11-29T09:15:00.000Z',
    status: 'New',
  },
];

function loadInquiries() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fallback cleanly to initial demo inquiries
  }
  return INITIAL_DEMO_INQUIRIES;
}

function saveInquiries(list) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage errors
  }
}

export const inquiryService = {
  validateInquiry(form) {
    const errors = {};

    if (!form.fullName || form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }

    const cleanedPhone = (form.phone || '').replace(/[\s\-()]/g, '');
    if (!cleanedPhone || !/^\+?[0-9]{10,15}$/.test(cleanedPhone)) {
      errors.phone = 'Please enter a valid contact number (10–15 digits).';
    }

    if (!form.propertyInterest) {
      errors.propertyInterest = 'Please select a property interest.';
    }

    if (!form.preferredLocation) {
      errors.preferredLocation = 'Please choose a preferred location.';
    }

    if (!form.message || form.message.trim().length < 10) {
      errors.message = 'Please include a brief message (at least 10 characters).';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  submitInquiry(form) {
    const record = {
      id: `inq-${Date.now()}`,
      ...form,
      submittedAt: new Date().toISOString(),
      status: 'New',
    };
    const next = [record, ...loadInquiries()];
    saveInquiries(next);
    return record;
  },

  listInquiries() {
    return loadInquiries();
  },

  updateInquiryStatus(id, status) {
    const next = loadInquiries().map((item) =>
      item.id === id ? { ...item, status } : item
    );
    saveInquiries(next);
    return next;
  },
};
