// import React from 'react';
// import { Link } from 'react-router-dom';

// const Home = () => {
//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <section className="py-16 text-center">
//         <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
//           Modern Student Attendance System
//         </h1>
//         <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-10">
//           Streamline your classroom management with QR code technology and real-time analytics.
//         </p>
        
        
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
//           <Link to="/generator" className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 shadow-lg hover:shadow-xl">
//             <div className="flex flex-col items-center text-center">
//               <div className="bg-blue-500/20 p-3 rounded-full mb-4">
//                 <svg className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
//                 </svg>
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Generate QR</h3>
//               <p className="text-sm text-blue-200">Create student QR codes</p>
//             </div>
//           </Link>
          
//           <Link to="/scanner" className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 shadow-lg hover:shadow-xl">
//             <div className="flex flex-col items-center text-center">
//               <div className="bg-green-500/20 p-3 rounded-full mb-4">
//                 <svg className="h-10 w-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
//                 </svg>
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Scan QR</h3>
//               <p className="text-sm text-blue-200">Scan student QR codes</p>
//             </div>
//           </Link>
          
//           <Link to="/saved" className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 shadow-lg hover:shadow-xl">
//             <div className="flex flex-col items-center text-center">
//               <div className="bg-purple-500/20 p-3 rounded-full mb-4">
//                 <svg className="h-10 w-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
//                 </svg>
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Saved Codes</h3>
//               <p className="text-sm text-blue-200">View saved QR codes</p>
//             </div>
//           </Link>
          
//           <Link to="/history" className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 shadow-lg hover:shadow-xl">
//             <div className="flex flex-col items-center text-center">
//               <div className="bg-amber-500/20 p-3 rounded-full mb-4">
//                 <svg className="h-10 w-10 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               </div>
//               <h3 className="text-lg font-semibold text-white mb-2">Scan History</h3>
//               <p className="text-sm text-blue-200">View attendance history</p>
//             </div>
//           </Link>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-16 bg-white/5 rounded-2xl mt-12 backdrop-blur-sm">
//         <div className="max-w-5xl mx-auto px-4">
//           <h2 className="text-3xl font-bold text-white text-center mb-12">Why Choose Our System?</h2>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="text-center p-6 bg-blue-900/30 rounded-xl hover:bg-blue-900/50 transition-colors">
//               <div className="bg-blue-500/20 p-3 rounded-full inline-flex mb-4">
//                 <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-semibold text-white mb-2">Fast & Efficient</h3>
//               <p className="text-blue-200">Quickly track attendance with QR code scanning technology.</p>
//             </div>
            
//             <div className="text-center p-6 bg-purple-900/30 rounded-xl hover:bg-purple-900/50 transition-colors">
//               <div className="bg-purple-500/20 p-3 rounded-full inline-flex mb-4">
//                 <svg className="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-semibold text-white mb-2">Secure</h3>
//               <p className="text-blue-200">Your data is protected with modern security practices.</p>
//             </div>
            
//             <div className="text-center p-6 bg-green-900/30 rounded-xl hover:bg-green-900/50 transition-colors">
//               <div className="bg-green-500/20 p-3 rounded-full inline-flex mb-4">
//                 <svg className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-semibold text-white mb-2">Easy Reports</h3>
//               <p className="text-blue-200">Generate detailed attendance reports with one click.</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;




import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getScanHistory } from '../utils/scanHistory';

const Home = () => {
  const [recentScans, setRecentScans] = useState(0);
  const [totalStudents, setTotalStudents] = useState(0);

  useEffect(() => {
    // Load stats on component mount
    const history = getScanHistory();
    setRecentScans(history.length);
    
    // Count unique students (for demo purposes)
    const studentIds = new Set();
    history.forEach(scan => {
      if (scan.type === 'student' && scan.data.studentId) {
        studentIds.add(scan.data.studentId);
      }
    });
    setTotalStudents(studentIds.size);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Modern Student Attendance System
        </h1>
        <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-10">
          Streamline your classroom management with QR code technology and real-time analytics.
        </p>
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
          <div className="bg-blue-900/30 p-6 rounded-xl text-center backdrop-blur-sm">
            <div className="text-3xl font-bold text-white mb-2">{totalStudents}</div>
            <p className="text-blue-200">Registered Students</p>
          </div>
          <div className="bg-green-900/30 p-6 rounded-xl text-center backdrop-blur-sm">
            <div className="text-3xl font-bold text-white mb-2">{recentScans}</div>
            <p className="text-green-200">Total Scans</p>
          </div>
          <div className="bg-purple-900/30 p-6 rounded-xl text-center backdrop-blur-sm">
            <div className="text-3xl font-bold text-white mb-2">{Math.round(recentScans / 30)}</div>
            <p className="text-purple-200">Daily Average</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <Link to="/generator" className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 shadow-lg hover:shadow-xl group">
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-500/20 p-3 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <svg className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Generate QR</h3>
              <p className="text-sm text-blue-200">Create student QR codes</p>
            </div>
          </Link>
          
          <Link to="/scanner" className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 shadow-lg hover:shadow-xl group">
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-500/20 p-3 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <svg className="h-10 w-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Scan QR</h3>
              <p className="text-sm text-blue-200">Scan student QR codes</p>
            </div>
          </Link>
          
          <Link to="/saved" className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 shadow-lg hover:shadow-xl group">
            <div className="flex flex-col items-center text-center">
              <div className="bg-purple-500/20 p-3 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <svg className="h-10 w-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Saved Codes</h3>
              <p className="text-sm text-blue-200">View saved QR codes</p>
            </div>
          </Link>
          
          <Link to="/history" className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/30 shadow-lg hover:shadow-xl group">
            <div className="flex flex-col items-center text-center">
              <div className="bg-amber-500/20 p-3 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <svg className="h-10 w-10 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Scan History</h3>
              <p className="text-sm text-blue-200">View attendance history</p>
            </div>
          </Link>
        </div>

        <p className="text-sm text-blue-300 mt-8 max-w-2xl mx-auto">
          Note: QR scanning requires camera permissions in your browser. For the best experience, use Chrome or Firefox on a mobile device.
        </p>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white/5 rounded-2xl mt-12 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Why Choose Our System?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-900/30 rounded-xl hover:bg-blue-900/50 transition-colors group">
              <div className="bg-blue-500/20 p-3 rounded-full inline-flex mb-4 group-hover:scale-110 transition-transform">
                <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Fast & Efficient</h3>
              <p className="text-blue-200">Quickly track attendance with QR code scanning technology.</p>
            </div>
            
            <div className="text-center p-6 bg-purple-900/30 rounded-xl hover:bg-purple-900/50 transition-colors group">
              <div className="bg-purple-500/20 p-3 rounded-full inline-flex mb-4 group-hover:scale-110 transition-transform">
                <svg className="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Secure</h3>
              <p className="text-blue-200">Your data is protected with modern security practices.</p>
            </div>
            
            <div className="text-center p-6 bg-green-900/30 rounded-xl hover:bg-green-900/50 transition-colors group">
              <div className="bg-green-500/20 p-3 rounded-full inline-flex mb-4 group-hover:scale-110 transition-transform">
                <svg className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Easy Reports</h3>
              <p className="text-blue-200">Generate detailed attendance reports with one click.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 mt-12">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-400">1</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Generate QR Codes</h3>
              <p className="text-blue-200">Create unique QR codes for each student with their information.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-400">2</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Scan for Attendance</h3>
              <p className="text-blue-200">Students scan their codes to mark attendance quickly and accurately.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-purple-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-400">3</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">View Reports</h3>
              <p className="text-blue-200">Access comprehensive attendance records and analytics.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;