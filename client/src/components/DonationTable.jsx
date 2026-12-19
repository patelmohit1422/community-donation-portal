const dateFormatter = new Intl.DateTimeFormat(undefined, {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
});

const numberFormatter = new Intl.NumberFormat();

function formatDonationDate(value) {
  if (!value) {
    return '—';
  }
  const isoMatch = typeof value === 'string' && value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const parsed = isoMatch
    ? new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]))
    : new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return '—';
  }
  return dateFormatter.format(parsed);
}

function DonationTable({
  donations,
  isLoading,
  loadError,
  activeActionId,
  onUpdateStatus,
  onDelete,
  onRetry,
  headerActions,
}) {
  function handleDeleteClick(donation) {
    const id = donation._id ?? donation.id;
    const confirmed = window.confirm(
      `Delete the donation of "${donation.donationItem}" from ${donation.donorName}? This cannot be undone.`
    );
    if (confirmed) {
      onDelete(id);
    }
  }

  return (
    <section className="card card--table" aria-labelledby="table-heading">
      <div className="section-header">
        <div>
          <h2 id="table-heading" className="section-title">
            Donation Records
          </h2>
          <p className="section-subtitle">
            View donations, update Pending entries to Distributed, or remove records.
          </p>
        </div>
        <div className="section-header__actions">
          {headerActions}
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={onRetry}
            disabled={isLoading}
          >
            {isLoading ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="state-panel" role="status" aria-live="polite">
          <p className="state-panel__title">Loading donations…</p>
          <p className="state-panel__text">
            Fetching the latest donation records from the server.
          </p>
        </div>
      ) : loadError ? (
        <div className="inline-banner" role="alert">
          <span>{loadError}</span>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={onRetry}
            disabled={isLoading}
          >
            Try Again
          </button>
        </div>
      ) : donations.length === 0 ? (
        <div className="state-panel">
          <p className="state-panel__title">No donations recorded yet</p>
          <p className="state-panel__text">
            Use the form above to record the first community donation.
          </p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="donation-table">
            <thead>
              <tr>
                <th scope="col">Donor</th>
                <th scope="col">Item</th>
                <th scope="col">Quantity</th>
                <th scope="col">Donation Date</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((donation) => {
                const id = donation._id ?? donation.id;
                const isDistributed = donation.status === 'Distributed';
                const isBusy = activeActionId === id;

                return (
                  <tr key={id}>
                    <td className="cell-donor" data-label="Donor">
                      {donation.donorName}
                    </td>
                    <td className="cell-item" data-label="Item">
                      {donation.donationItem}
                    </td>
                    <td className="cell-qty" data-label="Quantity">
                      {numberFormatter.format(Number(donation.quantity))}
                    </td>
                    <td className="cell-date" data-label="Donation Date">
                      {formatDonationDate(donation.donationDate)}
                    </td>
                    <td data-label="Status">
                      <span
                        className={`status-badge ${
                          isDistributed
                            ? 'status-badge--distributed'
                            : 'status-badge--pending'
                        }`}
                      >
                        {isDistributed ? 'Distributed' : 'Pending'}
                      </span>
                    </td>
                    <td data-label="Actions">
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn btn--status btn--sm"
                          onClick={() => onUpdateStatus(donation)}
                          disabled={isDistributed || isBusy}
                          aria-label={
                            isDistributed
                              ? `${donation.donorName} donation is already distributed`
                              : `Mark donation from ${donation.donorName} as distributed`
                          }
                        >
                          {isDistributed ? 'Distributed' : isBusy ? 'Updating…' : 'Mark Distributed'}
                        </button>
                        <button
                          type="button"
                          className="btn btn--danger btn--sm"
                          onClick={() => handleDeleteClick(donation)}
                          disabled={isBusy}
                          aria-label={`Delete donation from ${donation.donorName}`}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default DonationTable;
