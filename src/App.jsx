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
              onChan
