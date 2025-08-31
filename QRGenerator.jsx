// import React, { useState } from 'react';
// // import QRCode from 'qrcode.react';
// import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';

// const QRGenerator = () => {
//   const [studentData, setStudentData] = useState({
//     studentId: '',
//     name: '',
//     department: '',
//     class: '',
//     phone: '',
//     altPhone: ''
//   });

//   const [generatedQR, setGeneratedQR] = useState(null);

//   const handleChange = (e) => {
//     setStudentData({
//       ...studentData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setGeneratedQR(JSON.stringify(studentData));
//   };

//   const downloadQR = () => {
//     const canvas = document.getElementById('qrcode');
//     const pngUrl = canvas.toDataURL('image/png');
//     const downloadLink = document.createElement('a');
//     downloadLink.href = pngUrl;
//     downloadLink.download = `student_${studentData.studentId}_qrcode.png`;
//     document.body.appendChild(downloadLink);
//     downloadLink.click();
//     document.body.removeChild(downloadLink);
//   };

//   return (
//     <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white">
//       <h1 className="text-3xl font-bold mb-6 text-center">Generate Student QR Code</h1>
      
//       <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div>
//           <label htmlFor="studentId" className="block text-sm font-medium mb-2">
//             Student ID *
//           </label>
//           <input
//             type="text"
//             id="studentId"
//             name="studentId"
//             value={studentData.studentId}
//             onChange={handleChange}
//             className="input-field"
//             required
//           />
//         </div>
        
//         <div>
//           <label htmlFor="name" className="block text-sm font-medium mb-2">
//             Full Name *
//           </label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={studentData.name}
//             onChange={handleChange}
//             className="input-field"
//             required
//           />
//         </div>
        
//         <div>
//           <label htmlFor="department" className="block text-sm font-medium mb-2">
//             Department *
//           </label>
//           <input
//             type="text"
//             id="department"
//             name="department"
//             value={studentData.department}
//             onChange={handleChange}
//             className="input-field"
//             required
//           />
//         </div>
        
//         <div>
//           <label htmlFor="class" className="block text-sm font-medium mb-2">
//             Class *
//           </label>
//           <input
//             type="text"
//             id="class"
//             name="class"
//             value={studentData.class}
//             onChange={handleChange}
//             className="input-field"
//             required
//           />
//         </div>
        
//         <div>
//           <label htmlFor="phone" className="block text-sm font-medium mb-2">
//             Phone Number *
//           </label>
//           <input
//             type="tel"
//             id="phone"
//             name="phone"
//             value={studentData.phone}
//             onChange={handleChange}
//             className="input-field"
//             required
//           />
//         </div>
        
//         <div>
//           <label htmlFor="altPhone" className="block text-sm font-medium mb-2">
//             Alternate Phone
//           </label>
//           <input
//             type="tel"
//             id="altPhone"
//             name="altPhone"
//             value={studentData.altPhone}
//             onChange={handleChange}
//             className="input-field"
//           />
//         </div>
        
//         <div className="md:col-span-2">
//           <button type="submit" className="w-full btn-primary">
//             Generate QR Code
//           </button>
//         </div>
//       </form>
      
//       {generatedQR && (
//         <div className="mt-8 text-center">
//           <div className="bg-white p-4 rounded-lg inline-block">
//             <QRCode
//               id="qrcode"
//               value={generatedQR}
//               size={200}
//               level="H"
//               includeMargin
//             />
//           </div>
//           <div className="mt-4">
//             <button onClick={downloadQR} className="btn-secondary mr-4">
//               Download QR Code
//             </button>
//             <button 
//               onClick={() => setGeneratedQR(null)} 
//               className="btn-secondary"
//             >
//               Generate New
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default QRGenerator;
// import React, { useState } from 'react';
// import { QRCodeSVG } from 'qrcode.react';
// import './QRGenerator.css';

// const QRGenerator = () => {
//   const [text, setText] = useState('');
//   const [size, setSize] = useState(128);
//   const [level, setLevel] = useState('H'); // Error correction level

//   return (
//     <div className="qr-generator">
//       <h2>QR Code Generator</h2>
      
//       <div className="controls">
//         <div className="input-group">
//           <label>Text or URL:</label>
//           <input
//             type="text"
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             placeholder="Enter text or URL"
//           />
//         </div>
        
//         <div className="input-group">
//           <label>Size:</label>
//           <input
//             type="range"
//             min="64"
//             max="256"
//             value={size}
//             onChange={(e) => setSize(parseInt(e.target.value))}
//           />
//           <span>{size}px</span>
//         </div>
        
//         <div className="input-group">
//           <label>Error Correction Level:</label>
//           <select value={level} onChange={(e) => setLevel(e.target.value)}>
//             <option value="L">Low (7%)</option>
//             <option value="M">Medium (15%)</option>
//             <option value="Q">Quartile (25%)</option>
//             <option value="H">High (30%)</option>
//           </select>
//         </div>
//       </div>
      
//       <div className="qr-preview">
//         {text ? (
//           <QRCodeSVG
//             value={text}
//             size={size}
//             level={level}
//             includeMargin={true}
//           />
//         ) : (
//           <p>Enter text to generate QR code</p>
//         )}
//       </div>
      
//       {text && (
//         <div className="download-section">
//           <p>Right-click on the QR code to save it</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default QRGenerator;

// QRGenerator.jsx
import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './QRGenerator.css';

const QRGenerator = () => {
  const [studentData, setStudentData] = useState({
    studentId: '',
    name: '',
    department: '',
    className: '',
    phone: '',
    altPhone: ''
  });

  const [generatedQR, setGeneratedQR] = useState(null);
  const qrRef = useRef();

  const handleChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const qrData = JSON.stringify(studentData);
    setGeneratedQR(qrData);
  };

  const downloadQR = () => {
    if (!qrRef.current) return;
    
    const svg = qrRef.current;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = `student_${studentData.studentId}_qrcode.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const resetForm = () => {
    setStudentData({
      studentId: '',
      name: '',
      department: '',
      className: '',
      phone: '',
      altPhone: ''
    });
    setGeneratedQR(null);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">Generate Student QR Code</h1>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label htmlFor="studentId" className="block text-sm font-medium mb-2">
            Student ID *
          </label>
          <input
            type="text"
            id="studentId"
            name="studentId"
            value={studentData.studentId}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={studentData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div>
          <label htmlFor="department" className="block text-sm font-medium mb-2">
            Department *
          </label>
          <input
            type="text"
            id="department"
            name="department"
            value={studentData.department}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div>
          <label htmlFor="className" className="block text-sm font-medium mb-2">
            Class *
          </label>
          <input
            type="text"
            id="className"
            name="className"
            value={studentData.className}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={studentData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        
        <div>
          <label htmlFor="altPhone" className="block text-sm font-medium mb-2">
            Alternate Phone
          </label>
          <input
            type="tel"
            id="altPhone"
            name="altPhone"
            value={studentData.altPhone}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="md:col-span-2">
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
            Generate QR Code
          </button>
        </div>
      </form>
      
      {generatedQR && (
        <div className="mt-8 text-center">
          <div className="bg-white p-4 rounded-lg inline-block">
            <QRCodeSVG
              ref={qrRef}
              value={generatedQR}
              size={256}
              level="H"
              includeMargin
            />
          </div>
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">Student Information</h3>
            <div className="bg-gray-900/50 p-4 rounded-lg text-left max-w-md mx-auto">
              <p><strong>ID:</strong> {studentData.studentId}</p>
              <p><strong>Name:</strong> {studentData.name}</p>
              <p><strong>Department:</strong> {studentData.department}</p>
              <p><strong>Class:</strong> {studentData.className}</p>
              <p><strong>Phone:</strong> {studentData.phone}</p>
              {studentData.altPhone && <p><strong>Alt Phone:</strong> {studentData.altPhone}</p>}
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-4">
            <button onClick={downloadQR} className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors">
              Download QR Code
            </button>
            <button onClick={resetForm} className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors">
              Generate New
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRGenerator;