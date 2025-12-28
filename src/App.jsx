import React, { useState, useRef } from 'react';
import { Download, RefreshCw, Plus, Minus, X, Divide, Trash2, FileText } from 'lucide-react';

const App = () => {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [course, setCourse] = useState('');
  const [operation, setOperation] = useState('-');
  const [worksheets, setWorksheets] = useState([]);
  const [showAnswers, setShowAnswers] = useState(false);
  const [numPages, setNumPages] = useState(1);
  const worksheetRef = useRef(null);

  const generateNumber = (digits, avoid1 = false) => {
    const min = Math.pow(10, digits - 1);
    const max = Math.pow(10, digits) - 1;
    let num = Math.floor(Math.random() * (max - min + 1)) + min;
    // Avoid generating numbers that contain the digit 1 if avoid1 is true
    if (avoid1) {
      while (num.toString().includes('1')) {
        num = Math.floor(Math.random() * (max - min + 1)) + min;
      }
    }
    return num;
  };

  const generateProblems = (count = 20) => {
    const newProblems = [];
    for (let i = 0; i < count; i++) {
      let num1 = generateNumber(5);
      let num2 = generateNumber(5);
      
      if (operation === '-' && num2 > num1) {
        [num1, num2] = [num2, num1];
      }
      
      let answer;
      switch (operation) {
        case '+':
          answer = num1 + num2;
          break;
        case '-':
          answer = num1 - num2;
          break;
        case 'x':
          num1 = generateNumber(2, true);
          num2 = generateNumber(2, true);
          answer = num1 * num2;
          break;
        case '/':
          num2 = generateNumber(1, true);
          answer = generateNumber(3, true);
          num1 = num2 * answer;
          break;
        default:
          answer = num1 - num2;
      }
      
      newProblems.push({ num1, num2, answer });
    }
    return newProblems;
  };

  const addWorksheets = () => {
    const newWorksheets = [];
    for (let i = 0; i < numPages; i++) {
      newWorksheets.push({
        id: Date.now() + i,
        problems: generateProblems(20),
        operation: operation,
        name: name,
        date: date,
        course: course
      });
    }
    setWorksheets([...worksheets, ...newWorksheets]);
  };

  const removeWorksheet = (id) => {
    setWorksheets(worksheets.filter(w => w.id !== id));
  };

  const clearAll = () => {
    setWorksheets([]);
  };

  const getOperationSymbol = (op) => {
    switch (op) {
      case '+': return '+';
      case '-': return '-';
      case 'x': return '×';
      case '/': return '÷';
      default: return '-';
    }
  };

  const getOperationTitle = (op) => {
    switch (op) {
      case '+': return 'Addition';
      case '-': return 'Subtraction';
      case 'x': return 'Multiplication';
      case '/': return 'Division';
      default: return 'Subtraction';
    }
  };

  const exportToPDF = () => {
    if (worksheets.length === 0) return;
    
    // Use browser's print dialog instead
    window.print();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4">
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body * {
            visibility: hidden;
          }
          .print-area, .print-area * {
            visibility: visible;
          }
          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white;
          }
          .page-break {
            page-break-after: always;
            page-break-inside: avoid;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
      <div className="max-w-6xl mx-auto">
        {/* Controls */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6 no-print">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Math Worksheet Generator
          </h1>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Grade/Class"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-3 mb-4">
            <button
              onClick={() => setOperation('-')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                operation === '-' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Minus size={20} /> Subtraction
            </button>
            <button
              onClick={() => setOperation('+')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                operation === '+' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Plus size={20} /> Addition
            </button>
            <button
              onClick={() => setOperation('x')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                operation === 'x' ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <X size={20} /> Multiplication
            </button>
            <button
              onClick={() => setOperation('/')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                operation === '/' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <Divide size={20} /> Division
            </button>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Number of Pages to Generate:
            </label>
            <input
              type="number"
              min="1"
              max="50"
              value={numPages}
              onChange={(e) => setNumPages(Math.max(1, Math.min(50, parseInt(e.target.value) || 1)))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-32"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={addWorksheets}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              <Plus size={20} /> Add {numPages} Page{numPages > 1 ? 's' : ''}
            </button>
            <button
              onClick={exportToPDF}
              disabled={worksheets.length === 0}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <Download size={20} /> Print/Save PDF ({worksheets.length} page{worksheets.length !== 1 ? 's' : ''})
            </button>
            <button
              onClick={clearAll}
              disabled={worksheets.length === 0}
              className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <Trash2 size={20} /> Clear All
            </button>
            <label className="flex items-center gap-2 px-6 py-3 bg-gray-200 rounded-lg cursor-pointer hover:bg-gray-300 transition">
              <input
                type="checkbox"
                checked={showAnswers}
                onChange={(e) => setShowAnswers(e.target.checked)}
                className="w-5 h-5"
              />
              <span className="font-semibold text-gray-700">Show Answers</span>
            </label>
          </div>

          {worksheets.length > 0 && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 text-blue-800 font-semibold">
                <FileText size={20} />
                <span>Total Pages: {worksheets.length}</span>
              </div>
            </div>
          )}
        </div>

        {/* Preview of worksheets count */}
        {worksheets.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-4 mb-4 no-print">
            <h2 className="text-xl font-bold text-gray-800 mb-3">Worksheet Preview</h2>
            <div className="flex flex-wrap gap-2">
              {worksheets.map((ws, index) => (
                <div key={ws.id} className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg">
                  <span className="text-sm font-semibold">Page {index + 1}</span>
                  <button
                    onClick={() => removeWorksheet(ws.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Worksheets for PDF */}
        <div ref={worksheetRef} className="space-y-0 print-area">
          {worksheets.map((worksheet, wsIndex) => (
            <div key={worksheet.id} className="bg-white page-break flex items-center justify-center" style={{ minHeight: '100vh' }}>
              <div className="w-full max-w-4xl p-12">
                <div className="border-4 border-gray-800 p-8">
                  <div className="flex justify-between items-start mb-8">
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <span className="font-semibold text-lg">Name:</span>
                        <span className="border-b-2 border-dotted border-gray-400 flex-1 min-w-[250px]">
                          {worksheet.name}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <span className="font-semibold text-lg">Date:</span>
                        <span className="border-b-2 border-dotted border-gray-400 flex-1 min-w-[250px]">
                          {worksheet.date}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <span className="font-semibold text-lg">Grade:</span>
                        <span className="border-b-2 border-dotted border-gray-400 flex-1 min-w-[250px]">
                          {worksheet.course}
                        </span>
                      </div>
                    </div>
                    <div className="border-4 border-gray-800 rounded-lg p-5 text-center">
                      <div className="text-3xl font-bold">{getOperationTitle(worksheet.operation)}</div>
                      <div className="text-base mt-1">with 5-digit numbers</div>
                      <div className="text-sm text-gray-600 mt-2">Page {wsIndex + 1}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-x-6 gap-y-10">
                    {worksheet.problems.map((problem, index) => (
                      <div key={index} className="text-center">
                        <div className="font-mono text-xl space-y-1">
                          <div className="text-right pr-2">{problem.num1.toLocaleString()}</div>
                          <div className="flex items-center justify-end pr-2">
                            <span className="mr-2 text-2xl">{getOperationSymbol(worksheet.operation)}</span>
                            <span className="border-b-2 border-black pb-1">
                              {problem.num2.toLocaleString()}
                            </span>
                          </div>
                          {showAnswers && (
                            <div className="text-right pr-2 text-blue-600 font-bold mt-2">
                              {problem.answer.toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;