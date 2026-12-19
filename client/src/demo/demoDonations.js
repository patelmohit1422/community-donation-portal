export const DEMO_STORAGE_KEY = 'cdmp_demo_donations_v1';

const INITIAL_DEMO_DONATIONS = [
  {
    _id: 'demo-001',
    donorName: 'Aarav Patel',
    donationItem: 'Rice Bags',
    quantity: 25,
    donationDate: '2026-12-18',
    status: 'Pending',
    createdAt: '2026-12-18T09:15:00.000Z',
  },
  {
    _id: 'demo-002',
    donorName: 'Meera Nair',
    donationItem: 'Blankets',
    quantity: 18,
    donationDate: '2026-12-17',
    status: 'Distributed',
    createdAt: '2026-12-17T14:20:00.000Z',
  },
  {
    _id: 'demo-003',
    donorName: 'Rohan Kulkarni',
    donationItem: 'School Notebooks',
    quantity: 60,
    donationDate: '2026-12-16',
    status: 'Pending',
    createdAt: '2026-12-16T11:05:00.000Z',
  },
  {
    _id: 'demo-004',
    donorName: 'Priya Sharma',
    donationItem: 'Food Packets',
    quantity: 40,
    donationDate: '2026-12-15',
    status: 'Distributed',
    createdAt: '2026-12-15T16:40:00.000Z',
  },
  {
    _id: 'demo-005',
    donorName: 'Vikram Desai',
    donationItem: 'Clothes',
    quantity: 32,
    donationDate: '2026-12-14',
    status: 'Pending',
    createdAt: '2026-12-14T10:30:00.000Z',
  },
  {
    _id: 'demo-006',
    donorName: 'Ananya Verma',
    donationItem: 'Cooking Oil',
    quantity: 15,
    donationDate: '2026-12-13',
    status: 'Pending',
    createdAt: '2026-12-13T13:10:00.000Z',
  },
  {
    _id: 'demo-007',
    donorName: 'Dr. Siddharth Mehta',
    donationItem: 'Medical Supplies',
    quantity: 12,
    donationDate: '2026-12-12',
    status: 'Distributed',
    createdAt: '2026-12-12T08:50:00.000Z',
  },
  {
    _id: 'demo-008',
    donorName: 'Kavita Joshi',
    donationItem: 'Drinking Water Bottles',
    quantity: 100,
    donationDate: '2026-12-11',
    status: 'Pending',
    createdAt: '2026-12-11T15:00:00.000Z',
  },
];

function cloneSeed() {
  return INITIAL_DEMO_DONATIONS.map((record) => ({ ...record }));
}

function saveDemoDonations(records) {
  window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(records));
  return records;
}

export function loadDemoDonations() {
  const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
  if (raw === null) {
    return saveDemoDonations(cloneSeed());
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : saveDemoDonations(cloneSeed());
  } catch {
    return saveDemoDonations(cloneSeed());
  }
}

export function createDemoDonation(payload) {
  const current = loadDemoDonations();
  const newRecord = {
    _id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    donorName: payload.donorName,
    donationItem: payload.donationItem,
    quantity: Number(payload.quantity),
    donationDate: payload.donationDate,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };

  const next = [newRecord, ...current];
  saveDemoDonations(next);
  return { record: newRecord, records: next };
}

export function updateDemoDonationStatus(id) {
  const current = loadDemoDonations();
  const target = current.find((item) => item._id === id);

  if (!target) {
    throw new Error('Demo donation not found.');
  }

  if (target.status !== 'Pending') {
    throw new Error('Only Pending donations can be updated to Distributed.');
  }

  const next = current.map((item) =>
    item._id === id ? { ...item, status: 'Distributed' } : item
  );
  saveDemoDonations(next);
  return next;
}

export function deleteDemoDonation(id) {
  const current = loadDemoDonations();
  const next = current.filter((item) => item._id !== id);
  if (next.length === current.length) {
    throw new Error('Demo donation not found.');
  }
  saveDemoDonations(next);
  return next;
}

export function clearDemoDonations() {
  return saveDemoDonations([]);
}

export function resetDemoDonations() {
  return saveDemoDonations(cloneSeed());
}
