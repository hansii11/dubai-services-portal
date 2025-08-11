import React, { useState } from 'react';

export default function App() {
  const [formData, setFormData] = useState({
    service: '',
    name: '',
    email: '',
    phone: '',
    message: '',
    accepted: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [showDoubleOptIn, setShowDoubleOptIn] = useState(false);

  const services = [
    'Firmensetup',
    'Visa Services inklusive Emirates ID',
    'Immobilienvermittlung',
    'Verwaltung von Bestandsimmobilien',
    'Sonstiges',
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.accepted) {
      alert('Bitte akzeptieren Sie die Datenschutzerklärung.');
      return;
    }
    setShowDoubleOptIn(true);
  };

  const handleConfirm = () => {
    // Hier API-Call oder Speicherung einfügen
    setSubmitted(true);
    setShowDoubleOptIn(false);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <h1 className="text-3xl font-bold mb-4">Danke für Ihre Anfrage!</h1>
        <p>Wir melden uns in Kürze bei Ihnen.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6">Dubai Service Portal</h1>
      <p className="mb-8 max-w-xl text-center">
        Wir bieten Ihnen Firmensetup, Visa Services, Immobilienvermittlung und Verwaltung in Dubai an – mit erfahrenen deutschsprachigen Partnern vor Ort.
      </p>

      {!showDoubleOptIn ? (
        <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 max-w-xl w-full" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Gewünschter Service</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              required
            >
              <option value="">Bitte wählen</option>
              {services.map((service, idx) => (
                <option key={idx} value={service}>{service}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">E-Mail</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="phone">Telefonnummer</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="message">Nachricht / Details</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="shadow border rounded w-full py-2 px-3 text-gray-700"
              rows="4"
            />
          </div>

          <div className="mb-4">
            <label className="inline-flex items-center">
              <input
                type="checkbox"
                name="accepted"
                checked={formData.accepted}
                onChange={handleChange}
                className="form-checkbox"
                required
              />
              <span className="ml-2 text-gray-700">Ich akzeptiere die Datenschutzerklärung.</span>
            </label>
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Anfrage senden
          </button>
        </form>
      ) : (
        <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 max-w-xl w-full text-center">
          <p className="mb-4">Bitte bestätigen Sie Ihre Anfrage per Double Opt-In.</p>
          <button
            onClick={handleConfirm}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
          >
            Bestätigen
          </button>
        </div>
      )}
    </div>
  );
}
