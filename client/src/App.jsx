import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import StatsCards from './components/StatsCards.jsx';
import DonationForm from './components/DonationForm.jsx';
import DonationTable from './components/DonationTable.jsx';
import {
  clearDemoDonations,
  createDemoDonation,
  deleteDemoDonation,
  loadDemoDonations,
  resetDemoDonations,
  updateDemoDonationStatus,
} from './demo/demoDonations.js';
import './App.css';

const API_ORIGIN = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const API_BASE = `${API_ORIGIN}/api/donations`;
const IS_DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true';

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : null;

  if (!response.ok) {
    const message =
      data?.message ||
      data?.error ||
      `Request failed with status ${response.status}.`;
    throw new Error(message);
  }

  return data;
}

function normalizeDonations(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (Array.isArray(payload?.data)) {
    return payload.data;
  }
  if (Array.isArray(payload?.donations)) {
    return payload.donations;
  }
  return [];
}

function App() {
  const [donations, setDonations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeActionId, setActiveActionId] = useState(null);
  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((type, message) => {
    setNotification({ type, message });
  }, []);

  const fetchDonations = useCallback(async ({ silent = false } = {}) => {
    if (!silent) {
      setIsLoading(true);
    }
    setLoadError('');

    if (IS_DEMO_MODE) {
      try {
        setDonations(loadDemoDonations());
      } catch {
        setLoadError('Unable to read demo donations from browser storage.');
      } finally {
        if (!silent) {
          setIsLoading(false);
        }
      }
      return;
    }

    try {
      const payload = await requestJson(API_BASE);
      setDonations(normalizeDonations(payload));
    } catch (error) {
      const message = error.message
        ? `Unable to load donations. ${error.message}`
        : 'Unable to load donations. Check that the backend server is running.';
      setLoadError(message);
    } finally {
      if (!silent) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchDonations();
  }, [fetchDonations]);

  // Derived statistics computed directly from live application state
  const totalDonations = donations.length;
  let pendingDonations = 0;
  let distributedDonations = 0;

  for (const donation of donations) {
    if (donation.status === 'Distributed') {
      distributedDonations += 1;
    } else {
      pendingDonations += 1;
    }
  }

  async function handleCreateDonation(payload) {
    setIsSubmitting(true);
    setNotification(null);

    if (IS_DEMO_MODE) {
      try {
        const { records } = createDemoDonation(payload);
        setDonations(records);
        showNotification('success', 'Donation created successfully (Demo Mode).');
        return true;
      } catch (error) {
        showNotification(
          'error',
          error.message || 'Unable to save demo donation.'
        );
        return false;
      } finally {
        setIsSubmitting(false);
      }
    }

    try {
      await requestJson(API_BASE, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      showNotification('success', 'Donation created successfully.');
      await fetchDonations({ silent: true });
      return true;
    } catch (error) {
      showNotification(
        'error',
        error.message || 'Unable to create donation. Please try again.'
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdateStatus(donation) {
    if (!donation || donation.status === 'Distributed') {
      return;
    }

    const id = donation._id ?? donation.id;
    setActiveActionId(id);
    setNotification(null);

    if (IS_DEMO_MODE) {
      try {
        const next = updateDemoDonationStatus(id);
        setDonations(next);
        showNotification('success', 'Donation status updated successfully (Demo Mode).');
      } catch (error) {
        showNotification(
          'error',
          error.message || 'Unable to update demo donation status.'
        );
      } finally {
        setActiveActionId(null);
      }
      return;
    }

    try {
      await requestJson(`${API_BASE}/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: JSON.stringify({ status: 'Distributed' }),
      });
      showNotification('success', 'Donation status updated successfully.');
      await fetchDonations({ silent: true });
    } catch (error) {
      showNotification(
        'error',
        error.message || 'Unable to update donation status. Please try again.'
      );
    } finally {
      setActiveActionId(null);
    }
  }

  async function handleDeleteDonation(id) {
    setActiveActionId(id);
    setNotification(null);

    if (IS_DEMO_MODE) {
      try {
        const next = deleteDemoDonation(id);
        setDonations(next);
        showNotification('success', 'Donation deleted successfully (Demo Mode).');
      } catch (error) {
        showNotification(
          'error',
          error.message || 'Unable to delete demo donation.'
        );
      } finally {
        setActiveActionId(null);
      }
      return;
    }

    try {
      await requestJson(`${API_BASE}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      showNotification('success', 'Donation deleted successfully.');
      await fetchDonations({ silent: true });
    } catch (error) {
      showNotification(
        'error',
        error.message || 'Unable to delete donation. Please try again.'
      );
    } finally {
      setActiveActionId(null);
    }
  }

  function handleResetDemoData() {
    setDonations(resetDemoDonations());
    setLoadError('');
    showNotification('success', 'Sample demo records restored.');
  }

  function handleClearDemoData() {
    setDonations(clearDemoDonations());
    setLoadError('');
    showNotification('success', 'Demo records cleared.');
  }

  return (
    <div className="portal-layout">
      <div className="ambient-bg" aria-hidden="true">
        <span className="ambient-orb ambient-orb--peach" />
        <span className="ambient-orb ambient-orb--gold" />
        <span className="ambient-orb ambient-orb--rose" />
      </div>

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="container portal-main">
        {notification ? (
          <div
            className={`notification notification--${notification.type}`}
            role={notification.type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
          >
            <span>{notification.message}</span>
            <button
              type="button"
              className="notification__dismiss"
              onClick={() => setNotification(null)}
              aria-label="Dismiss notification"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        <StatsCards
          total={totalDonations}
          pending={pendingDonations}
          distributed={distributedDonations}
        />

        <DonationForm
          onSubmit={handleCreateDonation}
          isSubmitting={isSubmitting}
        />

        <DonationTable
          donations={donations}
          isLoading={isLoading}
          loadError={loadError}
          activeActionId={activeActionId}
          onUpdateStatus={handleUpdateStatus}
          onDelete={handleDeleteDonation}
          onRetry={() => fetchDonations()}
          headerActions={
            IS_DEMO_MODE ? (
              <>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={handleResetDemoData}
                >
                  Reset Sample Data
                </button>
                <button
                  type="button"
                  className="btn btn--danger btn--sm"
                  onClick={handleClearDemoData}
                >
                  Clear Demo Data
                </button>
              </>
            ) : null
          }
        />
      </main>

      <footer className="portal-footer">
        <div className="container">
          Community Donation Management Portal &middot; MCA Semester 1 Full Stack Development
        </div>
      </footer>
    </div>
  );
}

export default App;
