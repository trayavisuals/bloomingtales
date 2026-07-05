import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Users, MessageSquare, Phone, CheckCircle, Sparkles } from 'lucide-react';
import { Reservation } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: (reservation: Reservation) => void;
}

export default function ReservationModal({ isOpen, onClose, onSubmitSuccess }: ReservationModalProps) {
  const [formData, setFormData] = useState<Reservation>({
    name: '',
    phone: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    time: '18:30',
    guests: 2,
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 2 : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      const generatedId = 'BT-' + Math.floor(1000 + Math.random() * 9000);
      setTicketId(generatedId);
      onSubmitSuccess(formData);
    }, 1500);
  };

  const handleWhatsAppShare = () => {
    const message = `Hi Blooming Tales! I would like to reserve a table.
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Guests:* ${formData.guests}
*Date:* ${formData.date}
*Time:* ${formData.time}
${formData.specialRequests ? `*Special Note:* ${formData.specialRequests}` : ''}
*Ticket ID:* ${ticketId}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/918277000000?text=${encodedMessage}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black"
            id="modal-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-brand-100"
            id="reservation-modal-content"
          >
            {/* Header */}
            <div className="bg-brand-50 px-6 py-4 flex justify-between items-center border-b border-brand-100">
              <div className="flex items-center gap-2">
                <span className="text-xl">🌸</span>
                <h3 className="font-display font-semibold text-lg text-brand-900">Reserve Your Table</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-brand-100 text-gray-500 hover:text-brand-700 transition"
                aria-label="Close modal"
                id="close-modal-btn"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4" id="reservation-form">
                  <p className="text-sm text-gray-600">
                    Join us at BTM Layout for good food and great times. Fill out the details below to lock in your table!
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-brand-100 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-sm bg-brand-50/30"
                        placeholder="Aishwarya"
                        id="res-name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number *</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-xs text-gray-400 font-medium">+91</span>
                        <input
                          type="tel"
                          name="phone"
                          required
                          pattern="[0-9]{10}"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full pl-11 pr-3 py-2 border border-brand-100 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-sm bg-brand-50/30"
                          placeholder="8277XXXXXX"
                          id="res-phone"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-1">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Guests</label>
                      <div className="relative">
                        <Users size={14} className="absolute left-3 top-3 text-brand-500" />
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          className="w-full pl-8 pr-2 py-2 border border-brand-100 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-sm bg-brand-50/30 appearance-none"
                          id="res-guests"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map(n => (
                            <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="col-span-1">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Date</label>
                      <div className="relative">
                        <Calendar size={14} className="absolute left-3 top-3 text-brand-500 pointer-events-none" />
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full pl-8 pr-2 py-2 border border-brand-100 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-xs bg-brand-50/30"
                          id="res-date"
                        />
                      </div>
                    </div>

                    <div className="col-span-1">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Time</label>
                      <div className="relative">
                        <Clock size={14} className="absolute left-3 top-3 text-brand-500 pointer-events-none" />
                        <input
                          type="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          className="w-full pl-8 pr-2 py-2 border border-brand-100 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-xs bg-brand-50/30"
                          id="res-time"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Special Notes (Optional)</label>
                    <textarea
                      name="specialRequests"
                      rows={2}
                      value={formData.specialRequests}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-brand-100 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none text-sm bg-brand-50/30 resize-none"
                      placeholder="e.g. Birthday celebration, sitting by the window, extra spicy!"
                      id="res-notes"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-500 hover:bg-brand-600 text-white font-display font-medium py-3 rounded-xl transition duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-brand-100 hover:shadow-lg disabled:opacity-75 disabled:cursor-not-allowed"
                    id="submit-reservation-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Securing Table...
                      </>
                    ) : (
                      <>Confirm Reservation</>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-4"
                  id="success-reservation-screen"
                >
                  <div className="flex justify-center">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 relative">
                      <CheckCircle size={44} />
                      <motion.div
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 bg-green-100 rounded-full -z-10 opacity-55"
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-2xl text-gray-900">Table Reserved!</h4>
                    <p className="text-sm text-gray-600 mt-1">We are so excited to host you at Blooming Tales!</p>
                  </div>

                  <div className="bg-brand-50 p-4 rounded-2xl border border-brand-100 max-w-sm mx-auto space-y-2 text-left">
                    <div className="flex justify-between border-b border-brand-100/60 pb-2">
                      <span className="text-xs font-semibold text-brand-900/60 uppercase tracking-wider">Ticket ID</span>
                      <span className="font-mono text-sm font-bold text-brand-700">{ticketId}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-700 pt-1">
                      <div><strong className="text-gray-900">Name:</strong> {formData.name}</div>
                      <div><strong className="text-gray-900">Guests:</strong> {formData.guests} Pax</div>
                      <div><strong className="text-gray-900">Date:</strong> {formData.date}</div>
                      <div><strong className="text-gray-900">Time:</strong> {formData.time}</div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    Please show this ticket ID at the counter. For quick support or alterations, click below to ping us directly on WhatsApp.
                  </p>

                  <div className="flex flex-col gap-2 max-w-xs mx-auto">
                    <button
                      onClick={handleWhatsAppShare}
                      className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-medium py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition duration-200 cursor-pointer text-sm shadow"
                      id="whatsapp-confirm-btn"
                    >
                      <Phone size={16} />
                      Send Details via WhatsApp
                    </button>
                    <button
                      onClick={() => {
                        setIsSuccess(false);
                        onClose();
                      }}
                      className="w-full text-gray-500 hover:text-gray-700 text-xs font-semibold transition"
                      id="dismiss-success-btn"
                    >
                      Close & Return
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
