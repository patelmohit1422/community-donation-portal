function handleCardTilt(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;

  card.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
  card.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`);
}

function resetCardTilt(event) {
  const card = event.currentTarget;
  card.style.setProperty('--tilt-x', '0deg');
  card.style.setProperty('--tilt-y', '0deg');
}

function StatsCards({ total, pending, distributed }) {
  return (
    <section aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">
        Donation Summary Statistics
      </h2>
      <div className="stats-grid">
        <article
          className="stat-card stat-card--total"
          onMouseMove={handleCardTilt}
          onMouseLeave={resetCardTilt}
        >
          <div className="stat-card__top">
            <span className="stat-card__label">Total Donations</span>
            <span className="stat-card__icon stat-card__icon--total" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
            </span>
          </div>
          <strong key={`total-${total}`} className="stat-card__value">
            {total}
          </strong>
          <span className="stat-card__hint">All recorded donations</span>
        </article>

        <article
          className="stat-card stat-card--pending"
          onMouseMove={handleCardTilt}
          onMouseLeave={resetCardTilt}
        >
          <div className="stat-card__top">
            <span className="stat-card__label">Pending Donations</span>
            <span className="stat-card__icon stat-card__icon--pending" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
          </div>
          <strong key={`pending-${pending}`} className="stat-card__value">
            {pending}
          </strong>
          <span className="stat-card__hint">Awaiting distribution</span>
        </article>

        <article
          className="stat-card stat-card--distributed"
          onMouseMove={handleCardTilt}
          onMouseLeave={resetCardTilt}
        >
          <div className="stat-card__top">
            <span className="stat-card__label">Distributed Donations</span>
            <span className="stat-card__icon stat-card__icon--distributed" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </span>
          </div>
          <strong key={`distributed-${distributed}`} className="stat-card__value">
            {distributed}
          </strong>
          <span className="stat-card__hint">Delivered to community</span>
        </article>
      </div>
    </section>
  );
}

export default StatsCards;
