import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardFooter, Button, Input, Badge, Empty } from '../components/UI';
import { Modal } from '../components/Feedback';
import { mockClients } from '../utils/mockData';
import { formatDate, formatPrice, getDaysSince } from '../utils/helpers';
import { Plus, Search, Mail, Phone, Calendar, DollarSign, MapPin } from 'lucide-react';

function ClientCard({ client }) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <img
            src={client.avatar}
            alt={client.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-primary-200 dark:border-primary-800"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              {client.name}
            </h3>
            <div className="space-y-1 mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href={`mailto:${client.email}`} className="hover:text-primary-600 dark:hover:text-primary-400">
                  {client.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href={`tel:${client.phone}`} className="hover:text-primary-600 dark:hover:text-primary-400">
                  {client.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="text-xs">{client.address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-1">Stays</p>
            <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
              {client.totalStays}
            </p>
          </div>
          <div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-1">Total Spent</p>
            <p className="text-lg font-bold text-primary-600 dark:text-primary-400">
              {formatPrice(client.totalSpent)}
            </p>
          </div>
          <div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-1">Member</p>
            <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
              {getDaysSince(client.registeredDate)}d ago
            </p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        <Button variant="secondary" size="sm" fullWidth>
          View Details
        </Button>
        <Button variant="primary" size="sm" fullWidth>
          Booking
        </Button>
      </CardFooter>
    </Card>
  );
}

function AddClientModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Adding client:', formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Client"
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Add Client
          </Button>
        </>
      }
    >
      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="John"
            required
          />
          <Input
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Doe"
            required
          />
        </div>

        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="john@example.com"
          required
        />

        <Input
          label="Phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1 (555) 123-4567"
          required
        />

        <Input
          label="Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="123 Main Street"
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="New York"
          />
          <Input
            label="Country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            placeholder="United States"
          />
        </div>
      </form>
    </Modal>
  );
}

export default function ClientsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredClients = useMemo(() => {
    let filtered = mockClients.filter((client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.phone.includes(searchQuery),
    );

    if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'spent') {
      filtered.sort((a, b) => b.totalSpent - a.totalSpent);
    } else if (sortBy === 'recent') {
      filtered.sort((a, b) => new Date(b.registeredDate) - new Date(a.registeredDate));
    }

    return filtered;
  }, [searchQuery, sortBy]);

  const stats = {
    totalClients: mockClients.length,
    totalSpent: mockClients.reduce((sum, c) => sum + c.totalSpent, 0),
    avgSpent: Math.round(mockClients.reduce((sum, c) => sum + c.totalSpent, 0) / mockClients.length),
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Page header */}
      <div className="flex items-center justify-between gap-4 flex-col sm:flex-row">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">Clients</h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">Manage your guest directory</p>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Client
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Clients</p>
            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              {stats.totalClients}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Spent</p>
            <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              {formatPrice(stats.totalSpent)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Average Spend</p>
            <p className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">
              {formatPrice(stats.avgSpent)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by name, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
        >
          <option value="name">Sort by Name</option>
          <option value="spent">Sort by Spent</option>
          <option value="recent">Sort by Recent</option>
        </select>
      </div>

      {/* Clients grid */}
      {filteredClients.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client) => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      ) : (
        <Empty
          title="No clients found"
          description={searchQuery ? 'Try adjusting your search criteria' : 'Add your first client'}
          action={
            !searchQuery && (
              <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>
                <Plus className="w-4 h-4" />
                Add Client
              </Button>
            )
          }
        />
      )}

      {/* Add Client Modal */}
      <AddClientModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
