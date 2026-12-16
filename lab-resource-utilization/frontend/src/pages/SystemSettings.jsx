import React, { useState } from 'react';

const SystemSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form State
  const [generalSettings, setGeneralSettings] = useState({
    platformName: 'Lab Resource Utilization Platform',
    maintenanceMode: false,
    defaultLeadTime: '24',
    maxSlotDurationHours: '8',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailAlertsEnabled: true,
    overdueAlertThresholdHours: '2',
    calibrationNoticeDays: '14',
    digestFrequency: 'DAILY',
  });

  const [accessSettings, setAccessSettings] = useState({
    otpVerificationRequired: true,
    sessionTimeoutMinutes: '60',
    maxActiveBookingsPerUser: '5',
    allowCrossDepartmentBooking: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3500);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 p-6 md:p-8 font-sans relative">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-100/80 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
            <p className="text-slate-500 mt-1">Configure global parameters, security policies, and system preferences.</p>
          </div>
          {savedSuccess && (
            <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-sm font-medium rounded-xl animate-fadeIn flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
              System settings saved successfully!
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 mb-8 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition whitespace-nowrap ${
              activeTab === 'general'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            General Platform
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition whitespace-nowrap ${
              activeTab === 'notifications'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Notifications & Alerts
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition whitespace-nowrap ${
              activeTab === 'security'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Security & Access Policy
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-xl">
          
          {/* TAB 1: GENERAL */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Platform Application Name</label>
                <input
                  type="text"
                  value={generalSettings.platformName}
                  onChange={(e) => setGeneralSettings({ ...generalSettings, platformName: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Default Advance Lead Time (Hours)</label>
                  <input
                    type="number"
                    value={generalSettings.defaultLeadTime}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, defaultLeadTime: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                  <p className="text-xs text-slate-500 mt-1">Minimum notice required before a booking slot starts.</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Max Single Booking Duration (Hours)</label>
                  <input
                    type="number"
                    value={generalSettings.maxSlotDurationHours}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, maxSlotDurationHours: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">System Maintenance Mode</h4>
                  <p className="text-xs text-slate-500">Temporarily restrict new bookings for scheduled platform maintenance.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={generalSettings.maintenanceMode}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, maintenanceMode: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>
            </div>
          )}

          {/* TAB 2: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">Email Notifications</h4>
                  <p className="text-xs text-slate-500">Send automatic transactional emails (Brevo SMTP) for approvals, reminders, and alerts.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={notificationSettings.emailAlertsEnabled}
                    onChange={(e) => setNotificationSettings({ ...notificationSettings, emailAlertsEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Overdue Booking Alert Threshold (Hours)</label>
                  <input
                    type="number"
                    value={notificationSettings.overdueAlertThresholdHours}
                    onChange={(e) => setNotificationSettings({ ...notificationSettings, overdueAlertThresholdHours: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Calibration Notice Advance (Days)</label>
                  <input
                    type="number"
                    value={notificationSettings.calibrationNoticeDays}
                    onChange={(e) => setNotificationSettings({ ...notificationSettings, calibrationNoticeDays: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SECURITY */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">Require OTP Verification on Registration</h4>
                  <p className="text-xs text-slate-500">Validate user emails via 6-digit OTP code before granting access.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={accessSettings.otpVerificationRequired}
                    onChange={(e) => setAccessSettings({ ...accessSettings, otpVerificationRequired: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">Allow Cross-Department Resource Sharing</h4>
                  <p className="text-xs text-slate-500">Permit researchers to request equipment owned by other departments.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={accessSettings.allowCrossDepartmentBooking}
                    onChange={(e) => setAccessSettings({ ...accessSettings, allowCrossDepartmentBooking: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Max Active Bookings Per User</label>
                  <input
                    type="number"
                    value={accessSettings.maxActiveBookingsPerUser}
                    onChange={(e) => setAccessSettings({ ...accessSettings, maxActiveBookingsPerUser: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Session Timeout (Minutes)</label>
                  <input
                    type="number"
                    value={accessSettings.sessionTimeoutMinutes}
                    onChange={(e) => setAccessSettings({ ...accessSettings, sessionTimeoutMinutes: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium transition shadow-lg shadow-purple-600/20 text-sm"
            >
              Save Configuration
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default SystemSettings;
