import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardFooter, Button, Input, Badge, Empty } from '../components/UI';
import { Modal, Alert } from '../components/Feedback';
import { mockRooms } from '../utils/mockData';
import { formatPrice, getStatusColor, capitalizeFirst } from '../utils/helpers';
import { Plus, Search, Wifi, Wind, Tv, Droplet, MapPin, DollarSign, Users, AlertCircle } from 'lucide-react';

const amenitiesIcons = {
  WiFi: Wifi,
  AC: Wind,
  TV: Tv,
  Minibar: null,
  Jacuzzi: Droplet,
  Balcony: null,
};

function RoomCard({ room }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image */}
      <div className="relative h-40 bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
        <img src={room.image} alt={`Room ${room.number}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
        <Badge
          variant={room.status === 'available' ? 'success' : room.status === 'booked' ? 'primary' : 'warning'}
          size="sm"
          className="absolute top-3 right-3"
        >
          {capitalizeFirst(room.status)}
        </Badge>
      </div>

      {/* Content */}
      <CardContent className="pt-4">
        <div>
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Room</p>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">#{room.number}</h3>
            </div>
            <span className="text-lg font-semibold text-primary-600 dark:text-primary-400">{formatPrice(room.price)}</span>
          </div>

          <div className="space-y-2 my-4">
            <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
              <MapPin className="w-4 h-4" />
              <span>Floor {room.floor}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
              <Users className="w-4 h-4" />
              <span>Capacity: {room.capacity} guest{room.capacity > 1 ? 's' : ''}</span>
            </div>
          </div>

          {/* Amenities */}
          <div className="flex flex-wrap gap-1">
            {room.amenities.slice(0, 4).map((amenity) => {
              const Icon = amenitiesIcons[amenity];
              return (
                <Badge key={amenity} variant="secondary" size="sm" icon={Icon}>
                  {amenity}
                </Badge>
              );
            })}
            {room.amenities.length > 4 && (
              <Badge variant="secondary" size="sm">
                +{room.amenities.length - 4}
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="gap-2">
        <Button variant="secondary" size="sm" fullWidth>
          View
        </Button>
        <Button variant="primary" size="sm" fullWidth>
          Book
        </Button>
      </CardFooter>
    </Card>
  );
}

function AddRoomModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    number: '',
    type: 'Single',
    floor: '',
    capacity: '1',
    price: '',
    description: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, submit to API
    console.log('Adding room:', formData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Room" size="md" footer={
      <>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Add Room
        </Button>
      </>
    }>
      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Room Number"
            name="number"
            value={formData.number}
            onChange={handleChange}
            placeholder="e.g., 101"
            required
          />
          <Input
            label="Floor"
            name="floor"
            type="number"
            value={formData.floor}
            onChange={handleChange}
            placeholder="1"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1 block">Room Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
            >
              <option>Single</option>
              <option>Double</option>
              <option>Suite</option>
            </select>
          </div>
          <Input
            label="Capacity"
            name="capacity"
            type="number"
            value={formData.capacity}
            onChange={handleChange}
            placeholder="1"
            required
          />
        </div>

        <Input
          label="Price per Night"
          name="price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          placeholder="0.00"
          required
        />

        <div>
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1 block">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Room description..."
            rows="3"
            className="w-full px-4 py-2 rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
          />
        </div>
      </form>
    </Modal>
  );
}

export default function RoomsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredRooms = useMemo(() => {
    return mockRooms.filter((room) => {
      const matchesSearch = room.number.includes(searchQuery) || room.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === 'all' || room.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, filterStatus]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Page header */}
      <div className="flex items-center justify-between gap-4 flex-col sm:flex-row">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">Rooms</h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">Manage your property rooms</p>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Room
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by room number or type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
        >
          <option value="all">All Statuses</option>
          <option value="available">Available</option>
          <option value="booked">Booked</option>
          <option value="maintenance">Maintenance</option>
        </select>
      </div>

      {/* Rooms grid */}
      {filteredRooms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <Empty
          title="No rooms found"
          description={searchQuery ? 'Try adjusting your search criteria' : 'Add your first room to get started'}
          action={
            !searchQuery && (
              <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>
                <Plus className="w-4 h-4" />
                Add Room
              </Button>
            )
          }
        />
      )}

      {/* Add Room Modal */}
      <AddRoomModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
