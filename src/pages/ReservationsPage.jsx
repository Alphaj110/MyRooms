import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardFooter, Button, Input, Badge, Empty } from '../components/UI';
import { Modal, Alert } from '../components/Feedback';
import { mockReservations, mockClients } from '../utils/mockData';
import { formatPrice, formatDate, getReservationDays } from '../utils/helpers';
import { Plus, Search, Calendar, Users, MapPin, Mail, Phone } from 'lucide-react';

function ReservationCard({ reservation }) {
  const days = getReservationDays(reservation.checkIn, reservation.checkOut);

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              {reservation.clientName}
            </h3>
            <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              <MapPin className="w-4 h-4" />
              Room {reservation.roomNumber}
            </div>
          </div>
          <Badge
            variant={reservation.status === 'confirmed' ? 'success' : 'warning'}
            size="sm"
          >
            {reservation.status === 'confirmed' ? '✓ Confirmed' : 'Pending'}
          </Badge>
        </div>

        <div className="space-y-2 py-4 border-y border-neutral-200 dark:border-neutral-700">
          <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
            <Calendar className="w-4 h-4" />
            <span>
              {formatDate(reservation.checkIn)} → {formatDate(reservation.checkOut)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
            <Users className="w-4 h-4" />
            <span>{reservation.guests} guest{reservation.guests > 1 ? 's' : ''} • {days} night{days > 1 ? 's' : ''}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-neutral-600 dark:text-neutral-400 text-sm">Total Price</span>
          <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
            {formatPrice(reservation.totalPrice)}
          </span>
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        <Button variant="secondary" size="sm" fullWidth>
          View
        </Button>
        <Button variant="primary" size="sm" fullWidth>
          Manage
        </Button>
      </CardFooter>
    </Card>
  );
}

function AddReservationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    clientId: '',
    roomNumber: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Adding reservation:', formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="New Reservation"
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Create Reservation
          </Button>
        </>
      }
    >
      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1 block">
              Client
            </label>
            <select
              name="clientId"
              value={formData.clientId}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
              required
            >
              <option value="">Select a client</option>
              {mockClients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>
          <Input
            label="Room Number"
            name="roomNumber"
            value={formData.roomNumber}
            onChange={handleChange}
            placeholder="e.g., 101"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Check-in Date"
            name="checkIn"
            type="date"
            value={formData.checkIn}
            onChange={handleChange}
            required
          />
          <Input
            label="Check-out Date"
            name="checkOut"
            type="date"
            value={formData.checkOut}
            onChange={handleChange}
            required
          />
        </div>

        <Input
          label="Number of Guests"
          name="guests"
          type="number"
          value={formData.guests}
          onChange={handleChange}
          min="1"
          max="10"
          required
        />

        <div>
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1 block">
            Special Requests (Optional)
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any special requests or notes..."
            rows="3"
            className="w-full px-4 py-2 rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
          />
        </div>
      </form>
    </Modal>
  );
}

export default function ReservationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredReservations = useMemo(() => {
    return mockReservations.filter((reservation) => {
      const matchesSearch =
        reservation.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reservation.roomNumber.includes(searchQuery);
      const matchesStatus = filterStatus === 'all' || reservation.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, filterStatus]);

  const stats = {
    total: mockReservations.length,
    confirmed: mockReservations.filter((r) => r.status === 'confirmed').length,
    pending: mockReservations.filter((r) => r.status === 'pending').length,
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Page header */}
      <div className="flex items-center justify-between gap-4 flex-col sm:flex-row">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">Reservations</h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">Manage all bookings and reservations</p>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          New Reservation
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Total</p>
            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Confirmed</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.confirmed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Pending</p>
            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pending}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by guest name or room..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
        >
          <option value="all">All Status</option>
          <option value="confirmed">Confirmed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Reservations grid */}
      {filteredReservations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReservations.map((reservation) => (
            <ReservationCard key={reservation.id} reservation={reservation} />
          ))}
        </div>
      ) : (
        <Empty
          title="No reservations found"
          description={searchQuery ? 'Try adjusting your search criteria' : 'Create your first reservation'}
          action={
            !searchQuery && (
              <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>
                <Plus className="w-4 h-4" />
                New Reservation
              </Button>
            )
          }
        />
      )}

      {/* Add Reservation Modal */}
      <AddReservationModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
