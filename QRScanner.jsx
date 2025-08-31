// import React, { useState, useEffect } from 'react';

// const QRScanner = () => {
//   const [scanResult, setScanResult] = useState('');
//   const [scanError, setScanError] = useState('');

//   useEffect(() => {
//     // This would normally use a QR scanning library
//     // For now, we'll simulate scanning functionality
//     const handleKeyPress = (e) => {
//       if (e.key === 'Enter') {
//         simulateScan();
//       }
//     };

//     window.addEventListener('keypress', handleKeyPress);
//     return () => window.removeEventListener('keypress', handleKeyPress);
//   }, []);

//   const simulateScan = () => {
//     // Simulate scanning a QR code
//     const sampleData = {
//       studentId: 'STU2023001',
//       name: 'John Doe',
//       department: 'Computer Science',
//       class: 'CS-101',
//       phone: '555-1234',
//       altPhone: '555-5678',
//       timestamp: new Date().toISOString()
//     };
    
//     setScanResult(JSON.stringify(sampleData, null, 2));
//     setScanError('');
//   };

//   const clearResult = () => {
//     setScanResult('');
//     setScanError('');
//   };

//   return (
//     <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white">
//       <h1 className="text-3xl font-bold mb-6 text-center">QR Code Scanner</h1>
      
//       <div className="text-center">
//         <div className="relative mx-auto w-64 h-64 border-4 border-blue-500 rounded-lg overflow-hidden">
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="w-full h-1 bg-blue-500 animate-scan"></div>
//           </div>
//           <div className="absolute inset-0 flex items-center justify-center text-gray-400">
//             <svg className="w-24 h-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
//             </svg>
//           </div>
//         </div>
        
//         <p className="mt-4 text-blue-200">Press Enter to simulate QR scan</p>
        
//         <div className="mt-6">
//           <button onClick={simulateScan} className="btn-primary mr-4">
//             Simulate Scan
//           </button>
//           <button onClick={clearResult} className="btn-secondary">
//             Clear
//           </button>
//         </div>
//       </div>
      
//       {scanResult && (
//         <div className="mt-8 bg-green-900/30 p-6 rounded-xl">
//           <h2 className="text-xl font-semibold mb-4">Scan Result</h2>
//           <pre className="bg-black/30 p-4 rounded-lg overflow-auto">
//             {scanResult}
//           </pre>
//         </div>
//       )}
      
//       {scanError && (
//         <div className="mt-8 bg-red-900/30 p-6 rounded-xl">
//           <h2 className="text-xl font-semibold mb-4">Error</h2>
//           <p className="text-red-200">{scanError}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default QRScanner;

// QRScanner.jsx
// import React, { useState, useRef, useEffect } from 'react';
// import jsQR from 'jsqr';

// const QRScanner = () => {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [scanResult, setScanResult] = useState('');
//   const [scanError, setScanError] = useState('');
//   const [isScanning, setIsScanning] = useState(false);
//   const streamRef = useRef(null);

//   const startScanning = async () => {
//     try {
//       setIsScanning(true);
//       setScanResult('');
//       setScanError('');
      
//       const stream = await navigator.mediaDevices.getUserMedia({ 
//         video: { facingMode: "environment" } 
//       });
      
//       streamRef.current = stream;
//       videoRef.current.srcObject = stream;
//       videoRef.current.play();
      
//       requestAnimationFrame(tick);
//     } catch (err) {
//       setScanError('Cannot access camera: ' + err.message);
//       setIsScanning(false);
//     }
//   };

//   const stopScanning = () => {
//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach(track => track.stop());
//       streamRef.current = null;
//     }
//     setIsScanning(false);
//   };

//   const tick = () => {
//     if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
//       const canvas = canvasRef.current;
//       const video = videoRef.current;
      
//       canvas.height = video.videoHeight;
//       canvas.width = video.videoWidth;
      
//       const context = canvas.getContext('2d');
//       context.drawImage(video, 0, 0, canvas.width, canvas.height);
      
//       const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
//       const code = jsQR(imageData.data, imageData.width, imageData.height);
      
//       if (code) {
//         try {
//           const parsedData = JSON.parse(code.data);
//           setScanResult(JSON.stringify(parsedData, null, 2));
//           stopScanning();
//         } catch (e) {
//           setScanResult(code.data);
//           stopScanning();
//         }
//       }
//     }
    
//     if (isScanning) {
//       requestAnimationFrame(tick);
//     }
//   };

//   useEffect(() => {
//     return () => {
//       if (streamRef.current) {
//         streamRef.current.getTracks().forEach(track => track.stop());
//       }
//     };
//   }, []);

//   return (
//     <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white">
//       <h1 className="text-3xl font-bold mb-6 text-center">QR Code Scanner</h1>
      
//       <div className="text-center">
//         {!isScanning ? (
//           <button 
//             onClick={startScanning} 
//             className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg text-lg transition-colors mb-6"
//           >
//             Start Scanning
//           </button>
//         ) : (
//           <button 
//             onClick={stopScanning} 
//             className="bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-lg text-lg transition-colors mb-6"
//           >
//             Stop Scanning
//           </button>
//         )}
        
//         <div className="relative mx-auto w-full max-w-md h-64 border-4 border-blue-500 rounded-lg overflow-hidden bg-black">
//           <video 
//             ref={videoRef} 
//             className="w-full h-full object-cover"
//             playsInline
//           />
//           <canvas ref={canvasRef} className="hidden" />
          
//           {isScanning && (
//             <div className="absolute inset-0 flex items-center justify-center">
//               <div className="w-full h-1 bg-blue-500 animate-pulse"></div>
//             </div>
//           )}
//         </div>
        
//         <p className="mt-4 text-blue-200">
//           {isScanning ? 'Point camera at QR code' : 'Click Start Scanning to begin'}
//         </p>
//       </div>
      
//       {scanResult && (
//         <div className="mt-8 bg-green-900/30 p-6 rounded-xl">
//           <h2 className="text-xl font-semibold mb-4">Scan Result</h2>
//           <pre className="bg-black/30 p-4 rounded-lg overflow-auto max-h-60">
//             {scanResult}
//           </pre>
//           <button 
//             onClick={() => setScanResult('')} 
//             className="mt-4 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
//           >
//             Clear Result
//           </button>
//         </div>
//       )}
      
//       {scanError && (
//         <div className="mt-8 bg-red-900/30 p-6 rounded-xl">
//           <h2 className="text-xl font-semibold mb-4">Error</h2>
//           <p className="text-red-200">{scanError}</p>
//           <button 
//             onClick={() => setScanError('')} 
//             className="mt-4 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
//           >
//             Dismiss
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default QRScanner;


// QRScanner.jsx
// import React, { useState, useRef, useEffect } from 'react';
// import jsQR from 'jsqr';
// import { saveScanToHistory } from '../utils/scanHistory';

// const QRScanner = () => {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [scanResult, setScanResult] = useState('');
//   const [scanError, setScanError] = useState('');
//   const [isScanning, setIsScanning] = useState(false);
//   const [lastScan, setLastScan] = useState(null);
//   const [scanStatus, setScanStatus] = useState('idle'); // idle, scanning, success, error
//   const streamRef = useRef(null);

//   const startScanning = async () => {
//     try {
//       setIsScanning(true);
//       setScanStatus('scanning');
//       setScanResult('');
//       setScanError('');
//       setLastScan(null);
      
//       const stream = await navigator.mediaDevices.getUserMedia({ 
//         video: { facingMode: "environment" } 
//       });
      
//       streamRef.current = stream;
//       videoRef.current.srcObject = stream;
//       videoRef.current.play();
      
//       requestAnimationFrame(tick);
//     } catch (err) {
//       setScanError('Cannot access camera: ' + err.message);
//       setIsScanning(false);
//       setScanStatus('error');
//     }
//   };

//   const stopScanning = () => {
//     if (streamRef.current) {
//       streamRef.current.getTracks().forEach(track => track.stop());
//       streamRef.current = null;
//     }
//     setIsScanning(false);
//     setScanStatus('idle');
//   };

//   const tick = () => {
//     if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
//       const canvas = canvasRef.current;
//       const video = videoRef.current;
      
//       canvas.height = video.videoHeight;
//       canvas.width = video.videoWidth;
      
//       const context = canvas.getContext('2d');
//       context.drawImage(video, 0, 0, canvas.width, canvas.height);
      
//       const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
//       const code = jsQR(imageData.data, imageData.width, imageData.height);
      
//       if (code) {
//         try {
//           const parsedData = JSON.parse(code.data);
//           const scanRecord = saveScanToHistory({
//             data: parsedData,
//             rawData: code.data,
//             type: 'student'
//           });
          
//           setScanResult(JSON.stringify(parsedData, null, 2));
//           setLastScan(scanRecord);
//           setScanStatus('success');
//           stopScanning();
          
//           // Play success sound
//           playScanSound('success');
//         } catch (e) {
//           const scanRecord = saveScanToHistory({
//             data: code.data,
//             rawData: code.data,
//             type: 'text'
//           });
          
//           setScanResult(code.data);
//           setLastScan(scanRecord);
//           setScanStatus('success');
//           stopScanning();
          
//           // Play success sound
//           playScanSound('success');
//         }
//       }
//     }
    
//     if (isScanning) {
//       requestAnimationFrame(tick);
//     }
//   };

//   const playScanSound = (type) => {
//     // Create a simple beep sound
//     const audioContext = new (window.AudioContext || window.webkitAudioContext)();
//     const oscillator = audioContext.createOscillator();
//     const gainNode = audioContext.createGain();
    
//     oscillator.connect(gainNode);
//     gainNode.connect(audioContext.destination);
    
//     oscillator.type = 'sine';
//     oscillator.frequency.value = type === 'success' ? 800 : 400;
//     gainNode.gain.value = 0.1;
    
//     oscillator.start();
//     oscillator.stop(audioContext.currentTime + 0.1);
//   };

//   useEffect(() => {
//     return () => {
//       if (streamRef.current) {
//         streamRef.current.getTracks().forEach(track => track.stop());
//       }
//     };
//   }, []);

//   return (
//     <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white">
//       <h1 className="text-3xl font-bold mb-6 text-center">QR Code Scanner</h1>
      
//       <div className="text-center">
//         {!isScanning ? (
//           <button 
//             onClick={startScanning} 
//             className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg text-lg transition-colors mb-6"
//           >
//             Start Scanning
//           </button>
//         ) : (
//           <button 
//             onClick={stopScanning} 
//             className="bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-lg text-lg transition-colors mb-6"
//           >
//             Stop Scanning
//           </button>
//         )}
        
//         <div className="relative mx-auto w-full max-w-md h-64 border-4 border-blue-500 rounded-lg overflow-hidden bg-black">
//           <video 
//             ref={videoRef} 
//             className="w-full h-full object-cover"
//             playsInline
//           />
//           <canvas ref={canvasRef} className="hidden" />
          
//           {isScanning && (
//             <>
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="w-full h-1 bg-blue-500 animate-pulse"></div>
//               </div>
//               <div className="absolute inset-0 border-4 border-blue-400 rounded-lg pointer-events-none"></div>
//             </>
//           )}
          
//           {scanStatus === 'success' && (
//             <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
//               <svg className="h-16 w-16 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//               </svg>
//             </div>
//           )}
//         </div>
        
//         <div className="mt-4">
//           {scanStatus === 'scanning' && (
//             <div className="flex items-center justify-center text-blue-400">
//               <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
//               </svg>
//               <span>Scanning...</span>
//             </div>
//           )}
          
//           {scanStatus === 'success' && (
//             <div className="text-green-400 flex items-center justify-center">
//               <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//               </svg>
//               <span>Scan successful!</span>
//             </div>
//           )}
          
//           {scanStatus === 'error' && (
//             <div className="text-red-400 flex items-center justify-center">
//               <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//               <span>Scan failed</span>
//             </div>
//           )}
          
//           {scanStatus === 'idle' && !scanResult && (
//             <p className="text-blue-200">Click Start Scanning to begin</p>
//           )}
//         </div>
//       </div>
      
//       {scanResult && (
//         <div className="mt-8 bg-green-900/30 p-6 rounded-xl">
//           <h2 className="text-xl font-semibold mb-4">Scan Result</h2>
//           <div className="mb-4">
//             <span className="text-sm text-green-300 bg-green-900/50 px-2 py-1 rounded">
//               Scanned at: {new Date(lastScan.timestamp).toLocaleString()}
//             </span>
//           </div>
//           <pre className="bg-black/30 p-4 rounded-lg overflow-auto max-h-60">
//             {scanResult}
//           </pre>
//           <div className="mt-4 flex gap-2">
//             <button 
//               onClick={() => setScanResult('')} 
//               className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
//             >
//               Clear Result
//             </button>
//             <button 
//               onClick={startScanning} 
//               className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
//             >
//               Scan Again
//             </button>
//           </div>
//         </div>
//       )}
      
//       {scanError && (
//         <div className="mt-8 bg-red-900/30 p-6 rounded-xl">
//           <h2 className="text-xl font-semibold mb-4">Error</h2>
//           <p className="text-red-200">{scanError}</p>
//           <button 
//             onClick={() => setScanError('')} 
//             className="mt-4 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
//           >
//             Dismiss
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default QRScanner;


import React, { useState, useRef, useEffect } from 'react';
import jsQR from 'jsqr';
import { saveScanToHistory } from '../utils/scanHistory';

const QRScanner = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [scanResult, setScanResult] = useState('');
  const [scanError, setScanError] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [lastScan, setLastScan] = useState(null);
  const [scanStatus, setScanStatus] = useState('idle');
  const streamRef = useRef(null);
  const animationFrameRef = useRef(null);

  const startScanning = async () => {
    try {
      setIsScanning(true);
      setScanStatus('scanning');
      setScanResult('');
      setScanError('');
      setLastScan(null);
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      
      // Wait for video to be ready
      videoRef.current.onloadedmetadata = () => {
        videoRef.current.play();
        scanFrame();
      };
    } catch (err) {
      setScanError('Cannot access camera: ' + err.message);
      setIsScanning(false);
      setScanStatus('error');
    }
  };

  const stopScanning = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    setIsScanning(false);
    setScanStatus('idle');
  };

  const scanFrame = () => {
    if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const context = canvas.getContext('2d');
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);
      
      if (code) {
        try {
          const parsedData = JSON.parse(code.data);
          const scanRecord = saveScanToHistory({
            data: parsedData,
            rawData: code.data,
            type: 'student'
          });
          
          setScanResult(JSON.stringify(parsedData, null, 2));
          setLastScan(scanRecord);
          setScanStatus('success');
          stopScanning();
          
          // Play success sound
          playScanSound();
        } catch (e) {
          const scanRecord = saveScanToHistory({
            data: code.data,
            rawData: code.data,
            type: 'text'
          });
          
          setScanResult(code.data);
          setLastScan(scanRecord);
          setScanStatus('success');
          stopScanning();
          
          // Play success sound
          playScanSound();
        }
      } else {
        // Continue scanning if no QR code found
        animationFrameRef.current = requestAnimationFrame(scanFrame);
      }
    } else {
      animationFrameRef.current = requestAnimationFrame(scanFrame);
    }
  };

  const playScanSound = () => {
    // Create a simple beep sound
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.value = 800;
      gainNode.gain.value = 0.1;
      
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
      console.log('Audio not supported');
    }
  };

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">QR Code Scanner</h1>
      
      <div className="text-center">
        {!isScanning ? (
          <button 
            onClick={startScanning} 
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg text-lg transition-colors mb-6"
          >
            Start Scanning
          </button>
        ) : (
          <button 
            onClick={stopScanning} 
            className="bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-lg text-lg transition-colors mb-6"
          >
            Stop Scanning
          </button>
        )}
        
        <div className="relative mx-auto w-full max-w-md h-64 border-4 border-blue-500 rounded-lg overflow-hidden bg-black">
          <video 
            ref={videoRef} 
            className="w-full h-full object-cover"
            playsInline
            muted
          />
          <canvas ref={canvasRef} className="hidden" />
          
          {isScanning && (
            <>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-1 bg-blue-500 animate-pulse"></div>
              </div>
              <div className="absolute inset-0 border-4 border-blue-400 rounded-lg pointer-events-none"></div>
              <div className="absolute top-2 left-2 right-2 text-center">
                <span className="bg-black/70 text-white text-sm px-2 py-1 rounded">
                  Point camera at QR code
                </span>
              </div>
            </>
          )}
          
          {scanStatus === 'success' && (
            <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
              <svg className="h-16 w-16 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>
        
        <div className="mt-4">
          {scanStatus === 'scanning' && (
            <div className="flex items-center justify-center text-blue-400">
              <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Scanning for QR codes...</span>
            </div>
          )}
          
          {scanStatus === 'success' && (
            <div className="text-green-400 flex items-center justify-center">
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>QR code detected successfully!</span>
            </div>
          )}
          
          {scanStatus === 'error' && (
            <div className="text-red-400 flex items-center justify-center">
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              <span>Scan failed</span>
            </div>
          )}
          
          {scanStatus === 'idle' && !scanResult && (
            <p className="text-blue-200">Click Start Scanning to begin</p>
          )}
        </div>
      </div>
      
      {scanResult && (
        <div className="mt-8 bg-green-900/30 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Scan Result</h2>
          <div className="mb-4">
            <span className="text-sm text-green-300 bg-green-900/50 px-2 py-1 rounded">
              Scanned at: {new Date(lastScan.timestamp).toLocaleString()}
            </span>
          </div>
          <pre className="bg-black/30 p-4 rounded-lg overflow-auto max-h-60">
            {scanResult}
          </pre>
          <div className="mt-4 flex gap-2">
            <button 
              onClick={() => setScanResult('')} 
              className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Clear Result
            </button>
            <button 
              onClick={startScanning} 
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Scan Again
            </button>
          </div>
        </div>
      )}
      
      {scanError && (
        <div className="mt-8 bg-red-900/30 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Error</h2>
          <p className="text-red-200">{scanError}</p>
          <button 
            onClick={() => setScanError('')} 
            className="mt-4 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
};

export default QRScanner;