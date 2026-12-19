import { useRef, useState } from 'react';

const INITIAL_VALUES = {
  donorName: '',
  donationItem: '',
  quantity: '',
  donationDate: '',
};

function isValidDateString(dateValue) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return false;
  }
  const [year, month, day] = dateValue.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

function validateDonationForm(values) {
  const errors = {};
  const trimmedDonor = values.donorName.trim();
  const trimmedItem = values.donationItem.trim();
  const trimmedDate = values.donationDate.trim();
  const numericQuantity = Number(values.quantity);

  if (!trimmedDonor) {
    errors.donorName = 'Enter the donor name.';
  }

  if (!trimmedItem) {
    errors.donationItem = 'Enter the donation item.';
  }

  if (values.quantity === '' || !Number.isFinite(numericQuantity) || numericQuantity <= 0) {
    errors.quantity = 'Enter a valid quantity greater than zero.';
  }

  if (!trimmedDate || !isValidDateString(trimmedDate)) {
    errors.donationDate = 'Select a valid donation date.';
  }

  return errors;
}

function DonationForm({ onSubmit, isSubmitting }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const submittingRef = useRef(false);

  const donorInputRef = useRef(null);
  const itemInputRef = useRef(null);
  const quantityInputRef = useRef(null);
  const dateInputRef = useRef(null);

  function focusFirstError(validationErrors) {
    if (validationErrors.donorName) {
      donorInputRef.current?.focus();
    } else if (validationErrors.donationItem) {
      itemInputRef.current?.focus();
    } else if (validationErrors.quantity) {
      quantityInputRef.current?.focus();
    } else if (validationErrors.donationDate) {
      dateInputRef.current?.focus();
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting || submittingRef.current) {
      return;
    }

    const validationErrors = validateDonationForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstError(validationErrors);
      return;
    }

    const payload = {
      donorName: values.donorName.trim(),
      donationItem: values.donationItem.trim(),
      quantity: Number(values.quantity),
      donationDate: values.donationDate.trim(),
    };

    submittingRef.current = true;
    try {
      const succeeded = await onSubmit(payload);
      if (succeeded) {
        setValues(INITIAL_VALUES);
        setErrors({});
      }
    } finally {
      submittingRef.current = false;
    }
  }

  return (
    <section className="card card--form" aria-labelledby="form-heading">
      <div className="section-header">
        <div>
          <h2 id="form-heading" className="section-title">
            Record New Donation
          </h2>
          <p className="section-subtitle">
            All fields are required. New donations start with Pending status.
          </p>
        </div>
      </div>

      <form className="donation-form" onSubmit={handleSubmit} noValidate>
        <div className="donation-form__grid">
          <div className="form-field">
            <label htmlFor="donorName" className="form-label">
              Donor Name
              <span className="form-required" aria-hidden="true">*</span>
            </label>
            <input
              ref={donorInputRef}
              id="donorName"
              name="donorName"
              type="text"
              autoComplete="off"
              className={`form-input${errors.donorName ? ' form-input--error' : ''}`}
              placeholder="e.g., Priya Sharma…"
              value={values.donorName}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.donorName)}
              aria-describedby={errors.donorName ? 'donorName-error' : undefined}
              required
            />
            {errors.donorName ? (
              <p id="donorName-error" className="form-error" role="alert">
                {errors.donorName}
              </p>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="donationItem" className="form-label">
              Donation Item
              <span className="form-required" aria-hidden="true">*</span>
            </label>
            <input
              ref={itemInputRef}
              id="donationItem"
              name="donationItem"
              type="text"
              autoComplete="off"
              className={`form-input${errors.donationItem ? ' form-input--error' : ''}`}
              placeholder="e.g., Rice Bags, Blankets…"
              value={values.donationItem}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.donationItem)}
              aria-describedby={errors.donationItem ? 'donationItem-error' : undefined}
              required
            />
            {errors.donationItem ? (
              <p id="donationItem-error" className="form-error" role="alert">
                {errors.donationItem}
              </p>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="quantity" className="form-label">
              Quantity
              <span className="form-required" aria-hidden="true">*</span>
            </label>
            <input
              ref={quantityInputRef}
              id="quantity"
              name="quantity"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              autoComplete="off"
              className={`form-input${errors.quantity ? ' form-input--error' : ''}`}
              placeholder="e.g., 5…"
              value={values.quantity}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={errors.quantity ? 'quantity-error' : undefined}
              required
            />
            {errors.quantity ? (
              <p id="quantity-error" className="form-error" role="alert">
                {errors.quantity}
              </p>
            ) : null}
          </div>

          <div className="form-field">
            <label htmlFor="donationDate" className="form-label">
              Donation Date
              <span className="form-required" aria-hidden="true">*</span>
            </label>
            <input
              ref={dateInputRef}
              id="donationDate"
              name="donationDate"
              type="date"
              autoComplete="off"
              className={`form-input${errors.donationDate ? ' form-input--error' : ''}`}
              value={values.donationDate}
              onChange={handleChange}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.donationDate)}
              aria-describedby={errors.donationDate ? 'donationDate-error' : undefined}
              required
            />
            {errors.donationDate ? (
              <p id="donationDate-error" className="form-error" role="alert">
                {errors.donationDate}
              </p>
            ) : null}
          </div>
        </div>

        <div className="donation-form__actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={handleReset}
            disabled={isSubmitting}
          >
            Clear
          </button>
          <button
            type="submit"
            className="btn btn--primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving…' : 'Add Donation'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default DonationForm;
