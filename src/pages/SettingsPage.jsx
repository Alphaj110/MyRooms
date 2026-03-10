import React, { useState } from 'react';
import { useTheme, useAuth } from '../context';
import { useToast } from '../hooks';
import { Card, CardContent, CardHeader, CardFooter, Button, Input } from '../components/UI';
import { Alert } from '../components/Feedback';
import { Moon, Sun, LogOut, Bell, Lock, Globe } from 'lucide-react';

export default function SettingsPage() {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { success } = useToast();
  const [settings, setSettings] = useState({
    propertyName: 'My Hotel',
    email: user?.email || 'hotel@example.com',
    phone: '+1 (555) 987-6543',
    address: '123 Hotel Street, City, State',
    timezone: 'America/New_York',
    currency: 'USD',
  });

  const [editId, setEditId] = useState(null);
  const [tempValue, setTempValue] = useState('');

  const handleStartEdit = (id, value) => {
    setEditId(id);
    setTempValue(value);
  };

  const handleSave = (id) => {
    const key = id.replace('edit_', '');
    setSettings((prev) => ({ ...prev, [key]: tempValue }));
    setEditId(null);
    success('Settings saved successfully!');
  };

  const handleCancel = () => {
    setEditId(null);
  };

  const settingsList = [
    {
      id: 'propertyName',
      label: 'Property Name',
      icon: Globe,
      value: settings.propertyName,
      type: 'text',
    },
    {
      id: 'email',
      label: 'Email Address',
      icon: null,
      value: settings.email,
      type: 'email',
    },
    {
      id: 'phone',
      label: 'Phone Number',
      icon: null,
      value: settings.phone,
      type: 'tel',
    },
    {
      id: 'address',
      label: 'Address',
      icon: null,
      value: settings.address,
      type: 'text',
    },
    {
      id: 'timezone',
      label: 'Timezone',
      icon: null,
      value: settings.timezone,
      type: 'select',
      options: [
        'America/New_York',
        'America/Chicago',
        'America/Denver',
        'America/Los_Angeles',
        'Europe/London',
        'Europe/Paris',
        'Asia/Tokyo',
      ],
    },
    {
      id: 'currency',
      label: 'Currency',
      icon: null,
      value: settings.currency,
      type: 'select',
      options: ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'],
    },
  ];

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">Settings</h1>
        <p className="text-neutral-600 dark:text-neutral-400 mt-1">Manage your property and preferences</p>
      </div>

      {/* Account Section */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Account</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 py-4 border-b border-neutral-200 dark:border-neutral-700 last:border-b-0">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-primary-200 dark:border-primary-800"
            />
            <div className="flex-1">
              <p className="font-semibold text-neutral-900 dark:text-neutral-100">{user?.name}</p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{user?.role}</p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{user?.email}</p>
            </div>
            <Button variant="secondary" size="sm">
              Change Avatar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Property Settings */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Property Settings</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          {settingsList.map((setting) => {
            const isEditing = editId === `edit_${setting.id}`;
            const Icon = setting.icon;

            return (
              <div key={setting.id} className="flex items-center justify-between py-4 border-b border-neutral-200 dark:border-neutral-700 last:border-b-0">
                <div className="flex items-center gap-3 flex-1">
                  {Icon && (
                    <Icon className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      {setting.label}
                    </p>
                    {!isEditing && (
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {setting.value}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  {isEditing ? (
                    <>
                      {setting.type === 'select' ? (
                        <select
                          value={tempValue}
                          onChange={(e) => setTempValue(e.target.value)}
                          className="px-3 py-1 rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-sm"
                        >
                          {setting.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={setting.type}
                          value={tempValue}
                          onChange={(e) => setTempValue(e.target.value)}
                          className="px-3 py-1 rounded-lg border-2 border-primary-500 dark:border-primary-400 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 text-sm"
                          autoFocus
                        />
                      )}
                      <Button
                        variant="primary"
                        size="xs"
                        onClick={() => handleSave(setting.id)}
                      >
                        Save
                      </Button>
                      <Button
                        variant="secondary"
                        size="xs"
                        onClick={handleCancel}
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleStartEdit(`edit_${setting.id}`, setting.value)}
                    >
                      Edit
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Theme Settings */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Appearance</h2>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              {isDark ? (
                <Moon className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              ) : (
                <Sun className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              )}
              <div>
                <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Dark Mode
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  {isDark ? 'Currently enabled' : 'Currently disabled'}
                </p>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative inline-flex items-center h-6 w-11 rounded-full transition-colors ${
                isDark ? 'bg-primary-600' : 'bg-neutral-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isDark ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Notifications</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between py-4 border-b border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              <div>
                <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Email Notifications
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Receive updates about bookings
                </p>
              </div>
            </div>
            <button className="relative inline-flex items-center h-6 w-11 rounded-full bg-primary-600 transition-colors">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
            </button>
          </div>

          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              <div>
                <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  SMS Alerts
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Urgent notifications via SMS
                </p>
              </div>
            </div>
            <button className="relative inline-flex items-center h-6 w-11 rounded-full bg-neutral-300 dark:bg-neutral-700 transition-colors">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Security</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between py-4 border-b border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              <div>
                <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Change Password
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Update your account password
                </p>
              </div>
            </div>
            <Button variant="secondary" size="sm">
              Change
            </Button>
          </div>

          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              <div>
                <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Two-Factor Authentication
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Add an extra layer of security
                </p>
              </div>
            </div>
            <Button variant="secondary" size="sm">
              Enable
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200 dark:border-red-800">
        <CardHeader>
          <h2 className="text-lg font-semibold text-red-700 dark:text-red-400">Danger Zone</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert
            type="warning"
            title="Logout"
            message="You will be logged out from this device"
            action={
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  logout();
                }}
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
