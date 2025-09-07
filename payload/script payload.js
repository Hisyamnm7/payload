/**
 * Excavator Payload Management System - JavaScript Version
 * Author: AI Assistant
 * Date: 2025
 * 
 * Requirements:
 * npm install express cors multer xlsx canvas tesseract.js fs-extra open
 * 
 * Usage:
 * node excavator_payload_system.js
 * 
 * Website: http://localhost:3000
 */
# Pastikan Node.js terinstall (v14 atau lebih baru)
node --version
npm --version

# Clone atau download project ini
# Buat folder baru untuk project
mkdir excavator-payload-system
cd excavator-payload-system

const express = require('express');
const cors = require('cors');
const multer = require('multer');
const XLSX = require('xlsx');
const fs = require('fs-extra');
const path = require('path');
const open = require('open');
const Tesseract = require('tesseract.js');

class ExcavatorPayloadManager {
    constructor() {
        this.dataFile = 'payload_data.json';
        this.payloadData = this.loadData();
        this.initializeDirectories();
    }

    initializeDirectories() {
        // Create necessary directories
        const dirs = ['uploads', 'exports', 'temp'];
        dirs.forEach(dir => {
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        });
    }

    loadData() {
        try {
            if (fs.existsSync(this.dataFile)) {
                const data = fs.readFileSync(this.dataFile, 'utf8');
                return JSON.parse(data);
            }
        } catch (error) {
            console.error('Error loading data:', error);
        }

        // Default data berdasarkan sampel
        return [
            // EX2046 - Fleet Payload: 98.59
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX2046',
                hd: 'DT7208',
                payload: 106.76,
                pengawas: 'Supervisor A',
                payloadFleet: 98.59
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX2046',
                hd: 'DT7209',
                payload: 94.34,
                pengawas: 'Supervisor A',
                payloadFleet: 98.59
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX2046',
                hd: 'DT7210',
                payload: 97.53,
                pengawas: 'Supervisor A',
                payloadFleet: 98.59
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX2046',
                hd: 'DT7248',
                payload: 98.14,
                pengawas: 'Supervisor A',
                payloadFleet: 98.59
            },
            // EX3001 - Fleet Payload: 97.46
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3001',
                hd: 'DT7157',
                payload: 106.60,
                pengawas: 'Supervisor B',
                payloadFleet: 97.46
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3001',
                hd: 'DT7296',
                payload: 95.18,
                pengawas: 'Supervisor B',
                payloadFleet: 97.46
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3001',
                hd: 'DT7068',
                payload: 95.60,
                pengawas: 'Supervisor B',
                payloadFleet: 97.46
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3001',
                hd: 'DT7357',
                payload: 105.86,
                pengawas: 'Supervisor B',
                payloadFleet: 97.46
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3001',
                hd: 'DT7373',
                payload: 93.52,
                pengawas: 'Supervisor B',
                payloadFleet: 97.46
            },
            // EX3008 - Fleet Payload: 109.84
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3008',
                hd: 'DT7087',
                payload: 107.48,
                pengawas: 'Supervisor C',
                payloadFleet: 109.84
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3008',
                hd: 'DT7098',
                payload: 107.93,
                pengawas: 'Supervisor C',
                payloadFleet: 109.84
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3008',
                hd: 'DT7148',
                payload: 100.51,
                pengawas: 'Supervisor C',
                payloadFleet: 109.84
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3008',
                hd: 'DT7164',
                payload: 103.80,
                pengawas: 'Supervisor C',
                payloadFleet: 109.84
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3008',
                hd: 'DT7234',
                payload: 104.74,
                pengawas: 'Supervisor C',
                payloadFleet: 109.84
            },
            {
                tanggal: new Date().toISOString().split('T')[0],
                excavator: 'EX3008',
                hd: 'DT7231',
                payload: 101.18,
                pengawas: 'Supervisor C',
                payloadFleet: 109.84
            }
        ];
    }

    saveData() {
        try {
            fs.writeFileSync(this.dataFile, JSON.stringify(this.payloadData, null, 2));
            console.log('✅ Data saved successfully');
        } catch (error) {
            console.error('❌ Error saving data:', error);
        }
    }

    calculateFleetPayload(excavator) {
        const excavatorData = this.payloadData.filter(item => item.excavator === excavator);
        if (excavatorData.length === 0) return 0;
        
        const total = excavatorData.reduce((sum, item) => sum + item.payload, 0);
        return parseFloat((total / excavatorData.length).toFixed(2));
    }

    updateFleetPayloads() {
        const excavators = [...new Set(this.payloadData.map(item => item.excavator))];
        
        excavators.forEach(excavator => {
            const fleetPayload = this.calculateFleetPayload(excavator);
            this.payloadData.forEach(item => {
                if (item.excavator === excavator) {
                    item.payloadFleet = fleetPayload;
                }
            });
        });
    }

    addData(excavator, hd, payload, pengawas) {
        const newData = {
            tanggal: new Date().toISOString().split('T')[0],
            excavator: excavator.toUpperCase(),
            hd: hd.toUpperCase(),
            payload: parseFloat(payload),
            pengawas: pengawas,
            payloadFleet: 0
        };

        this.payloadData.push(newData);
        this.updateFleetPayloads();
        this.saveData();
        return newData;
    }

    getLowPayloadData(threshold = 98) {
        return this.payloadData.filter(item => item.payload < threshold);
    }

    getStats() {
        const excavators = [...new Set(this.payloadData.map(item => item.excavator))];
        const lowPayload = this.getLowPayloadData();
        const avgPayload = this.payloadData.reduce((sum, item) => sum + item.payload, 0) / this.payloadData.length;

        return {
            totalExcavators: excavators.length,
            totalHD: this.payloadData.length,
            lowPayload: lowPayload.length,
            avgPayload: parseFloat(avgPayload.toFixed(1))
        };
    }

    exportToExcel() {
        const lowPayloadData = this.getLowPayloadData();
        const stats = this.getStats();
        
        // Create workbook
        const wb = XLSX.utils.book_new();

        // Main data sheet
        const wsData = XLSX.utils.json_to_sheet(lowPayloadData, {
            header: ['tanggal', 'payloadFleet', 'excavator', 'hd', 'payload', 'pengawas']
        });

        // Set column headers
        XLSX.utils.sheet_add_aoa(wsData, [
            ['Tanggal', 'Payload Fleet (ton)', 'Excavator', 'HD', 'Payload (ton)', 'Nama Pengawas']
        ], { origin: 'A1' });

        // Summary sheet
        const summaryData = [
            ['Metric', 'Value'],
            ['Total Excavators', stats.totalExcavators],
            ['Total HD Units', stats.totalHD],
            ['HD dengan Payload < 98 ton', stats.lowPayload],
            ['Rata-rata Payload Keseluruhan', `${stats.avgPayload} ton`],
            ['Tanggal Generate Report', new Date().toLocaleString('id-ID')]
        ];

        const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);

        // Add sheets to workbook
        XLSX.utils.book_append_sheet(wb, wsData, 'Payload Data');
        XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

        // Generate filename
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];
        const filename = `exports/payload_report_${timestamp}_${Date.now()}.xlsx`;

        // Write file
        XLSX.writeFile(wb, filename);
        console.log(`📊 Excel file exported: ${filename}`);
        
        return filename;
    }
}

class OCRProcessor {
    constructor() {
        this.patterns = {
            excavator: /EX\d{4}/g,
            dtNumber: /DT\d{4}/g,
            payload: /\d{1,3}\.\d{2}/g,
            supervisor: /Supervisor\s+[A-Z]/g
        };
    }

    async processImage(imagePath) {
        try {
            console.log('🔍 Processing OCR for:', imagePath);
            
            const { data: { text } } = await Tesseract.recognize(imagePath, 'eng', {
                logger: m => {
                    if (m.status === 'recognizing text') {
                        console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
                    }
                }
            });

            console.log('✅ OCR completed');
            return this.parsePayloadData(text);
            
        } catch (error) {
            console.error('❌ OCR Error:', error);
            throw error;
        }
    }

    parsePayloadData(text) {
        const results = [];
        const lines = text.split('\n');
        
        let currentExcavator = null;
        let currentPayloadFleet = null;

        for (const line of lines) {
            const cleanLine = line.trim();
            if (!cleanLine) continue;

            // Look for excavator pattern
            const excavatorMatch = cleanLine.match(this.patterns.excavator);
            if (excavatorMatch) {
                currentExcavator = excavatorMatch[0];
                
                // Look for fleet payload in the same line
                const payloadMatch = cleanLine.match(this.patterns.payload);
                if (payloadMatch) {
                    currentPayloadFleet = parseFloat(payloadMatch[0]);
                }
            }

            // Look for DT numbers and individual payloads
            const dtMatch = cleanLine.match(this.patterns.dtNumber);
            const payloadMatches = cleanLine.match(this.patterns.payload);
            
            if (dtMatch && payloadMatches && currentExcavator) {
                // Usually the last payload number in the line is the individual payload
                const individualPayload = parseFloat(payloadMatches[payloadMatches.length - 1]);
                
                results.push({
                    excavator: currentExcavator,
                    hd: dtMatch[0],
                    payload: individualPayload,
                    payloadFleet: currentPayloadFleet || 0,
                    rawLine: cleanLine
                });
            }
        }

        return {
            extractedText: text,
            parsedData: results
        };
    }
}

// Initialize classes
const manager = new ExcavatorPayloadManager();
const ocrProcessor = new OCRProcessor();

// Express app setup
const app = express();
const upload = multer({ dest: 'uploads/' });

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Serve static files
app.use('/exports', express.static('exports'));

// API Routes
app.get('/api/data', (req, res) => {
    manager.updateFleetPayloads();
    const lowPayloadData = manager.getLowPayloadData();
    const stats = manager.getStats();
    
    res.json({
        data: lowPayloadData,
        stats: stats,
        allData: manager.payloadData
    });
});

app.post('/api/add', (req, res) => {
    try {
        const { excavator, hd, payload, pengawas } = req.body;
        const result = manager.addData(excavator, hd, payload, pengawas);
        res.json({ success: true, data: result });
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});

app.get('/api/export', (req, res) => {
    try {
        const filename = manager.exportToExcel();
        res.json({ success: true, filename: filename });
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});

app.post('/api/ocr', upload.single('image'), async (req, res) => {
    if (!req.file) {
        return res.json({ success: false, error: 'No file uploaded' });
    }

    try {
        const result = await ocrProcessor.processImage(req.file.path);
        
        // Clean up uploaded file
        fs.remove(req.file.path);
        
        res.json({
            success: true,
            extractedText: result.extractedText,
            parsedData: result.parsedData
        });
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});

// Serve dashboard HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// Create dashboard HTML file
function createDashboardHTML() {
    const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🚛 Dashboard Payload Fleet Excavator</title>
    <style>
        /* Include all the CSS from the original dashboard */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        .container {
            max-width: 1400px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            backdrop-filter: blur(10px);
        }
        .header {
            background: linear-gradient(135deg, #ff6b6b, #ee5a24);
            color: white;
            padding: 30px;
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        .header h1 { font-size: 2.5rem; margin-bottom: 10px; }
        .header p { font-size: 1.1rem; opacity: 0.9; }
        .controls {
            padding: 30px;
            background: #f8f9fa;
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
        }
        .btn {
            padding: 12px 24px;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .btn-primary { background: linear-gradient(135deg, #667eea, #764ba2); color: white; }
        .btn-success { background: linear-gradient(135deg, #56ab2f, #a8e6cf); color: white; }
        .btn-warning { background: linear-gradient(135deg, #f093fb, #f5576c); color: white; }
        .btn:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2); }
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            padding: 30px;
            background: #fff;
        }
        .stat-card {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 25px;
            border-radius: 15px;
            text-align: center;
            transition: transform 0.3s ease;
        }
        .stat-card:hover { transform: scale(1.05); }
        .stat-number { font-size: 2.5rem; font-weight: bold; margin-bottom: 10px; }
        .stat-label { font-size: 0.9rem; opacity: 0.9; text-transform: uppercase; letter-spacing: 1px; }
        table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
        th, td { padding: 15px; text-align: left; border-bottom: 1px solid #f0f0f0; }
        th { background: linear-gradient(135deg, #667eea, #764ba2); color: white; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
        tr:hover { background: rgba(102, 126, 234, 0.05); }
        .payload-low { color: #e74c3c; }
        .payload-ok { color: #27ae60; }
        .table-container { padding: 30px; background: #fff; }
        .search-box { padding: 10px 20px; border: 2px solid #e0e0e0; border-radius: 25px; width: 300px; }
        .search-box:focus { outline: none; border-color: #667eea; box-shadow: 0 0 10px rgba(102, 126, 234, 0.3); }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚛 Dashboard Payload Fleet Excavator</h1>
            <p>Monitoring dan Analisis Payload Real-time</p>
        </div>

        <div class="controls">
            <div style="display: flex; gap: 15px;">
                <button class="btn btn-primary" onclick="showAddModal()">+ Tambah Data</button>
                <button class="btn btn-success" onclick="exportToExcel()">📊 Export Excel</button>
                <button class="btn btn-warning" onclick="showOCRModal()">📷 OCR Scanner</button>
            </div>
            <input type="text" class="search-box" id="searchInput" placeholder="🔍 Cari excavator, HD, atau pengawas..." onkeyup="filterTable()">
        </div>

        <div class="stats">
            <div class="stat-card">
                <div class="stat-number" id="totalExcavators">0</div>
                <div class="stat-label">Total Excavators</div>
            </div>
            <div class="stat-card">
                <div class="stat-number" id="totalHD">0</div>
                <div class="stat-label">Total HD</div>
            </div>
            <div class="stat-card">
                <div class="stat-number" id="lowPayload">0</div>
                <div class="stat-label">HD < 98 Ton</div>
            </div>
            <div class="stat-card">
                <div class="stat-number" id="avgPayload">0</div>
                <div class="stat-label">Rata-rata Payload</div>
            </div>
        </div>

        <div class="table-container">
            <h2>📋 Data Payload Fleet (HD dengan Payload < 98 ton)</h2>
            <table id="payloadTable">
                <thead>
                    <tr>
                        <th>Tanggal</th>
                        <th>Payload Fleet</th>
                        <th>Excavator</th>
                        <th>HD</th>
                        <th>Payload (Ton)</th>
                        <th>Nama Pengawas</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody id="tableBody">
                </tbody>
            </table>
        </div>
    </div>

    <script>
        let allData = [];

        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            loadData();
        });

        async function loadData() {
            try {
                const response = await fetch('/api/data');
                const result = await response.json();
                
                allData = result.allData;
                updateStats(result.stats);
                renderTable(result.data);
            } catch (error) {
                console.error('Error loading data:', error);
            }
        }

        function updateStats(stats) {
            document.getElementById('totalExcavators').textContent = stats.totalExcavators;
            document.getElementById('totalHD').textContent = stats.totalHD;
            document.getElementById('lowPayload').textContent = stats.lowPayload;
            document.getElementById('avgPayload').textContent = stats.avgPayload;
        }

        function renderTable(data) {
            const tbody = document.getElementById('tableBody');
            tbody.innerHTML = '';

            data.forEach(item => {
                const row = tbody.insertRow();
                const statusClass = item.payload < 98 ? 'payload-low' : 'payload-ok';
                const statusText = item.payload < 98 ? '⚠️ Rendah' : '✅ Normal';

                row.innerHTML = \`
                    <td>\${item.tanggal}</td>
                    <td><strong>\${item.payloadFleet.toFixed(2)} ton</strong></td>
                    <td><strong>\${item.excavator}</strong></td>
                    <td>\${item.hd}</td>
                    <td class="\${statusClass}"><strong>\${item.payload.toFixed(2)} ton</strong></td>
                    <td>\${item.pengawas}</td>
                    <td class="\${statusClass}">\${statusText}</td>
                \`;
            });
        }

        function filterTable() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const rows = document.getElementById('tableBody').getElementsByTagName('tr');

            for (let i = 0; i < rows.length; i++) {
                const row = rows[i];
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            }
        }

        async function exportToExcel() {
            try {
                const response = await fetch('/api/export');
                const result = await response.json();
                
                if (result.success) {
                    alert('✅ Excel file berhasil di-export: ' + result.filename);
                } else {
                    alert('❌ Error: ' + result.error);
                }
            } catch (error) {
                alert('❌ Error exporting: ' + error.message);
            }
        }

        function showAddModal() {
            const excavator = prompt('Masukkan Excavator (contoh: EX2046):');
            if (!excavator) return;
            
            const hd = prompt('Masukkan HD (contoh: DT7001):');
            if (!hd) return;
            
            const payload = prompt('Masukkan Payload (ton):');
            if (!payload) return;
            
            const pengawas = prompt('Masukkan Nama Pengawas:');
            if (!pengawas) return;

            addData(excavator, hd, parseFloat(payload), pengawas);
        }

        async function addData(excavator, hd, payload, pengawas) {
            try {
                const response = await fetch('/api/add', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ excavator, hd, payload, pengawas })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert('✅ Data berhasil ditambahkan!');
                    loadData(); // Refresh data
                } else {
                    alert('❌ Error: ' + result.error);
                }
            } catch (error) {
                alert('❌ Error adding data: ' + error.message);
            }
        }

        function showOCRModal() {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = processOCR;
            input.click();
        }

        async function processOCR(event) {
            const file = event.target.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('image', file);

            try {
                alert('🔍 Memproses OCR... Mohon tunggu beberapa saat.');
                
                const response = await fetch('/api/ocr', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert(\`✅ OCR berhasil! Ditemukan \${result.parsedData.length} data.\`);
                    console.log('Extracted text:', result.extractedText);
                    console.log('Parsed data:', result.parsedData);
                    
                    // Auto-add parsed data
                    for (const data of result.parsedData) {
                        if (data.payload < 98) {
                            await addData(data.excavator, data.hd, data.payload, 'OCR Supervisor');
                        }
                    }
                } else {
                    alert('❌ OCR Error: ' + result.error);
                }
            } catch (error) {
                alert('❌ Error processing OCR: ' + error.message);
            }
        }
    </script>
</body>
</html>`;

    fs.writeFileSync('dashboard.html', htmlContent);
}

// Server startup
function startServer() {
    const PORT = 3000;
    
    // Create dashboard HTML
    createDashboardHTML();
    
    app.listen(PORT, () => {
        console.log('🚀 Excavator Payload Management System Started!');
        console.log('📊 Dashboard: http://localhost:' + PORT);
        console.log('📝 Data file: payload_data.json');
        console.log('📈 Excel exports: exports/ folder');
        console.log('🔍 OCR supported for image processing');
        console.log('=' .repeat(50));
        
        // Open browser after 2 seconds
        setTimeout(() => {
            open('http://localhost:' + PORT);
        }, 2000);
    });
}

// Start the server
startServer();

// Export for module usage
module.exports = { ExcavatorPayloadManager, OCRProcessor };

// Website URL: http://localhost:3000