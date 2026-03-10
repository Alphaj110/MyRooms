import React from 'react';
import { Card, CardHeader, CardContent } from '../components/UI';
import { mockDashboardStats, mockDashboardChartData, mockReservations, mockRooms } from '../utils/mockData';
import { formatPrice, formatDate } from '../utils/helpers';
import { TrendingUp, Users, DoorOpen, Calendar, Home } from 'lucide-react';

function StatCard({ icon: Icon, label, value, trend, trendType = 'up' }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm font-medium">{label}</p>
            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mt-1">{value}</p>
            {trend && (
              <p className={`text-xs mt-2 ${trendType === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {trendType === 'up' ? '↑' : '↓'} {trend} from last month
              </p>
            )}
          </div>
          <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
            <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function RevenueChart() {
  const data = mockDashboardChartData.revenue;
  const maxValue = Math.max(...data.map((d) => d.income));

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Revenue Trend</h3>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item) => {
            const height = (item.income / maxValue) * 100;
            return (
              <div key={item.month}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{item.month}</span>
                  <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{formatPrice(item.income)}</span>
                </div>
                <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${height}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function OccupancyChart() {
  const data = mockDashboardChartData.occupancy;
  const maxValue = 6;

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Weekly Occupancy</h3>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between gap-2 h-48">
          {data.map((item) => {
            const occupiedHeight = (item.occupied / maxValue) * 100;
            const availableHeight = (item.available / maxValue) * 100;

            return (
              <div key={item.time} className="flex-1 flex flex-col gap-1">
                <div className="flex gap-1 h-40 items-end">
                  <div className="flex-1 bg-primary-500 rounded-t" style={{ height: `${occupiedHeight}%` }}></div>
                  <div className="flex-1 bg-primary-200 dark:bg-primary-800 rounded-t" style={{ height: `${availableHeight}%` }}></div>
                </div>
                <span className="text-xs text-center text-neutral-600 dark:text-neutral-400 font-medium">{item.time}</span>
              </div>
            );
          })}
        </div>
        <div className="flex gap-4 mt-4 justify-center text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary-500 rounded"></div>
            <span className="text-neutral-600 dark:text-neutral-400">Occupied</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary-200 dark:bg-primary-800 rounded"></div>
            <span className="text-neutral-600 dark:text-neutral-400">Available</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function RecentReservations() {
  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Recent Reservations</h3>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {mockReservations.slice(0, 5).map((reservation) => (
            <div key={reservation.id} className="flex items-center justify-between py-2 border-b border-neutral-100 dark:border-neutral-700 last:border-b-0">
              <div>
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{reservation.clientName}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Room {reservation.roomNumber} • {formatDate(reservation.checkIn)} to {formatDate(reservation.checkOut)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{formatPrice(reservation.totalPrice)}</p>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full mt-1 inline-block ${
                    reservation.status === 'confirmed'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}
                >
                  {reservation.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">Dashboard</h1>
        <p className="text-neutral-600 dark:text-neutral-400 mt-1">Welcome back! Here's your property overview.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          icon={Home}
          label="Total Rooms"
          value={mockDashboardStats.totalRooms}
          trend="0"
        />
        <StatCard
          icon={DoorOpen}
          label="Available"
          value={mockDashboardStats.availableRooms}
          trend={`${Math.round((mockDashboardStats.availableRooms / mockDashboardStats.totalRooms) * 100)}%`}
        />
        <StatCard
          icon={Calendar}
          label="Booked"
          value={mockDashboardStats.bookedRooms}
          trend="12%"
          trendType="up"
        />
        <StatCard
          icon={Users}
          label="Total Clients"
          value={mockDashboardStats.totalClients}
          trend="2"
          trendType="up"
        />
        <StatCard
          icon={TrendingUp}
          label="Revenue"
          value={formatPrice(mockDashboardStats.monthlyRevenue)}
          trend="8%"
          trendType="up"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <OccupancyChart />
      </div>

      {/* Recent Reservations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentReservations />
        </div>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Quick Stats</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">Average Occupancy</span>
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">{mockDashboardStats.averageOccupancy}%</span>
              </div>
              <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                <div
                  className="bg-primary-500 h-2 rounded-full"
                  style={{ width: `${mockDashboardStats.averageOccupancy}%` }}
                ></div>
              </div>
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">Reservations Status</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600 dark:text-neutral-400">Confirmed</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">{mockDashboardStats.confirmedReservations}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600 dark:text-neutral-400">Pending</span>
                  <span className="font-semibold text-yellow-600 dark:text-yellow-400">{mockDashboardStats.pendingReservations}</span>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Last updated: {new Date().toLocaleTimeString()}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
