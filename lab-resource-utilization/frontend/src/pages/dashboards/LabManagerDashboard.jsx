import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { getUtilizationAnalytics } from '../../services/analyticsService';
import { getAllEquipment } from '../../services/equipmentService';
import { getAllBookings } from '../../services/bookingService';

const LabManagerDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [maintenanceCount, setMaintenanceCount] = useState(0);
  const [pendingBookingsCount, setPendingBookingsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    if (!user?.email) return;
    const fetchData = async () => {
      try {
        setLoading(true);
        const [analyticsData, equipmentData, bookingsData] = await Promise.all([
          getUtilizationAnalytics(user.email),
          getAllEquipment(),
          getAllBookings()
        ]);

        setAnalytics(analyticsData);
        
        const maintenance = equipmentData.filter(eq => eq.status === 'UNDER_MAINTENANCE').length;
        setMaintenanceCount(maintenance);
        
        const pending = bookingsData.filter(b => b.status === 'PENDING_APPROVAL' || b.status === 'PENDING').length;
        setPendingBookingsCount(pending);

      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user?.email]);

  const dashboardItems = [
    { 
      title: "Department equipment utilization heatmap", 
      desc: "Visualize usage patterns across your department's resources.", 
      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", 
      color: "text-indigo-600", bg: "bg-indigo-500/10",
      value: analytics ? `${analytics.utilizationPercentage}%` : null,
      label: "Global Utilization",
      link: null
    },
    { 
      title: "Booking adoption and no-show rates", 
      desc: "Track how effectively your lab's booking system is being used. Click to view all bookings.", 
      icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", 
      color: "text-emerald-700", bg: "bg-emerald-500/10",
      value: analytics ? analytics.totalBookings : null,
      label: "Total Bookings",
      link: "/bookings"
    },
    { 
      title: "Maintenance schedule overview", 
      desc: "Keep track of upcoming maintenance and repairs for your equipment. Click to view inventory.", 
      icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z", 
      color: "text-amber-700", bg: "bg-amber-500/10",
      value: maintenanceCount,
      label: "Items in Maintenance",
      link: "/equipment"
    },
    { 
      title: "Sharing requests and approvals", 
      desc: "Manage inbound equipment sharing requests. Click to view and approve.", 
      icon: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4", 
      color: "text-purple-600", bg: "bg-purple-500/10",
      value: pendingBookingsCount,
      label: "Pending Approvals",
      link: "/bookings?tab=all&status=PENDING_APPROVAL"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans pb-16 relative">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-100/80 blur-[120px] pointer-events-none"></div>

      <main className="max-w-7xl mx-auto px-6 mt-8 relative z-10 animate-fadeIn">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Lab Manager Dashboard</h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardItems.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => item.link && navigate(item.link)}
              className={`bg-white border border-slate-200 rounded-2xl p-6 shadow-xl transition flex flex-col h-full relative overflow-hidden group 
                ${item.link ? 'hover:-translate-y-1 hover:border-purple-500/30 cursor-pointer' : ''}`}
            >
              {item.isUnderDev && (
                <div className="absolute top-0 right-0 p-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200 uppercase tracking-wider">
                      Under Development
                  </span>
                </div>
              )}
              <div className={`p-3 ${item.bg} ${item.color} rounded-lg inline-block mb-4 w-12 h-12 flex items-center justify-center`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} /></svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 pr-24">{item.title}</h3>
              <p className="text-slate-500 text-sm mb-4 flex-grow">{item.desc}</p>
              
              <div className={`mt-auto h-24 flex items-center justify-center border border-dashed border-slate-200 rounded-lg text-slate-500 text-sm transition-all ${item.link ? 'group-hover:border-purple-500/20' : ''}`}>
                 {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4 animate-spin text-purple-600" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      Loading...
                    </span>
                 ) : item.isUnderDev ? (
                    <span className={`flex items-center gap-2 px-4 py-2 rounded-lg ${item.link ? 'group-hover:bg-purple-500/5' : ''}`}>
                      <svg className="w-4 h-4 animate-spin text-purple-600" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      Coming Soon
                    </span>
                 ) : (
                    <div className={`text-center transition-transform ${item.link ? 'group-hover:scale-105' : ''}`}>
                      <p className="text-3xl font-bold text-slate-900 mb-1">{item.value ?? 'N/A'}</p>
                      <p className="text-xs text-purple-600 uppercase tracking-wide font-semibold">{item.label}</p>
                      {item.link && (
                        <p className="text-[10px] text-slate-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          Click to view details &rarr;
                        </p>
                      )}
                    </div>
                 )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default LabManagerDashboard;
