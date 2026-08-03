/**
 * ============================================================
 * LaundryInsight – Smart Analytics Dashboard
 * Version    : v2.0.0 (Consolidated Single Page Application)
 * Deployment : Google Apps Script Web App
 * Database   : Google Spreadsheet
 * Storage    : PropertiesService + CacheService
 * License    : MIT
 * ============================================================
 */

// ────────────────────────────────────────────────────────────
// CONSTANTS
// ────────────────────────────────────────────────────────────
const APP_NAME    = 'LaundryInsight';
const APP_VERSION = 'v2.0.0';
const CACHE_TTL   = 300; // 5 minutes

const PROP_KEYS = {
  URL_INCOME    : 'SPREADSHEET_URL_INCOME',
  URL_EXPENSE   : 'SPREADSHEET_URL_EXPENSE',
  SETTINGS      : 'APP_SETTINGS',
};

const INCOME_COLS = {
  date      : 0,
  invoice   : 1,
  customer  : 2,
  type      : 3,
  weight    : 4,
  pricePerKg: 5,
  total     : 6,
  payment   : 7,
  status    : 8,
  note      : 9,
  id        : 10,
};

const EXPENSE_COLS = {
  date    : 0,
  category: 1,
  item    : 2,
  qty     : 3,
  price   : 4,
  total   : 5,
  supplier: 6,
  note    : 7,
  id      : 8,
};

const INCOME_HEADERS = ['Tanggal', 'Invoice', 'Nama Pelanggan', 'Jenis Layanan', 'Berat (Kg)', 'Harga per Kg', 'Total', 'Metode Pembayaran', 'Status', 'Catatan', 'ID'];
const EXPENSE_HEADERS = ['Tanggal', 'Kategori', 'Nama Barang', 'Jumlah', 'Harga', 'Total', 'Supplier', 'Catatan', 'ID'];

// ────────────────────────────────────────────────────────────
// ENTRY POINT
// ────────────────────────────────────────────────────────────

function doGet(e) {
  const template = HtmlService.createTemplateFromFile('Index');
  return template.evaluate()
    .setTitle(APP_NAME + ' – Smart Analytics Dashboard')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// ────────────────────────────────────────────────────────────
// SPREADSHEET AUTO-PROVISIONING & SETUP
// ────────────────────────────────────────────────────────────

function createSpreadsheetAuto() {
  try {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);

    const ss = SpreadsheetApp.create('LaundryInsight_Database_' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd'));
    
    let sheetIncome = ss.getSheets()[0];
    sheetIncome.setName('Income');
    sheetIncome.getRange(1, 1, 1, INCOME_HEADERS.length).setValues([INCOME_HEADERS]).setFontWeight('bold').setBackground('#F1F5F9');

    let sheetExpense = ss.insertSheet('Expense');
    sheetExpense.getRange(1, 1, 1, EXPENSE_HEADERS.length).setValues([EXPENSE_HEADERS]).setFontWeight('bold').setBackground('#F1F5F9');

    const url = ss.getUrl();

    const props = PropertiesService.getUserProperties();
    props.setProperty(PROP_KEYS.URL_INCOME, url);
    props.setProperty(PROP_KEYS.URL_EXPENSE, url);

    lock.releaseLock();
    _clearCache();

    return {
      success: true,
      message: 'Spreadsheet baru berhasil dibuat dan dihubungkan!',
      url: url,
      name: ss.getName(),
    };
  } catch (err) {
    return { success: false, message: 'Gagal membuat Spreadsheet: ' + err.message };
  }
}

function _ensureHeaders(sheet, headers) {
  if (!sheet) return;
  if (sheet.getLastRow() < 1) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold').setBackground('#F1F5F9');
  }
}

function saveSpreadsheetURL(type, url) {
  try {
    const key = type === 'income' ? PROP_KEYS.URL_INCOME : PROP_KEYS.URL_EXPENSE;
    if (!url || !url.trim()) {
      PropertiesService.getUserProperties().deleteProperty(key);
      _clearCache();
      return { success: true, message: 'Koneksi diputuskan.' };
    }

    const validation = validateSpreadsheet(url, type);
    if (!validation.valid) {
      return { success: false, message: validation.message };
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    PropertiesService.getUserProperties().setProperty(key, url);

    try {
      const ss = SpreadsheetApp.openByUrl(url);
      const sheet = ss.getSheets()[0];
      const headers = type === 'income' ? INCOME_HEADERS : EXPENSE_HEADERS;
      _ensureHeaders(sheet, headers);
    } catch (e) {
      Logger.log('Header ensure error: ' + e.message);
    }

    lock.releaseLock();
    _clearCache();

    return {
      success     : true,
      message     : 'Spreadsheet berhasil dihubungkan.',
      name        : validation.name,
      rowCount    : validation.rowCount,
      lastUpdated : validation.lastUpdated,
    };
  } catch (err) {
    return { success: false, message: 'Gagal menyimpan URL: ' + err.message };
  }
}

function validateSpreadsheet(url, type) {
  try {
    if (!url || !url.toString().trim()) {
      return { valid: false, message: 'URL tidak boleh kosong.' };
    }

    let ss;
    try {
      ss = SpreadsheetApp.openByUrl(url.toString().trim());
    } catch (e) {
      return { valid: false, message: 'Spreadsheet tidak dapat dibuka. Periksa URL dan izin akses.' };
    }

    const sheet = ss.getSheets()[0];
    if (!sheet) {
      return { valid: false, message: 'Spreadsheet tidak memiliki sheet.' };
    }

    const lastRow = sheet.getLastRow();
    const headers = lastRow >= 1 ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
    const minCols = type === 'income' ? 7 : 6;
    
    if (lastRow > 0 && headers.length < minCols) {
      return { valid: false, message: `Kolom tidak sesuai. Diperlukan minimal ${minCols} kolom.` };
    }

    const lastUpdated = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd MMM yyyy HH:mm');

    return {
      valid      : true,
      name       : ss.getName(),
      rowCount   : Math.max(0, lastRow - 1),
      lastUpdated: lastUpdated,
    };
  } catch (err) {
    return { valid: false, message: 'Validasi gagal: ' + err.message };
  }
}

function getSpreadsheetStatus(type) {
  try {
    const key = type === 'income' ? PROP_KEYS.URL_INCOME : PROP_KEYS.URL_EXPENSE;
    const url = PropertiesService.getUserProperties().getProperty(key);

    if (!url) {
      return { connected: false, message: 'Belum terhubung.' };
    }

    const validation = validateSpreadsheet(url, type);
    if (!validation.valid) {
      return { connected: false, message: validation.message };
    }

    return {
      connected   : true,
      name        : validation.name,
      rowCount    : validation.rowCount,
      lastUpdated : validation.lastUpdated,
      url         : url,
    };
  } catch (err) {
    return { connected: false, message: 'Error: ' + err.message };
  }
}

function getInitialSetup() {
  const props = PropertiesService.getUserProperties();
  let hasIncomeUrl = !!props.getProperty(PROP_KEYS.URL_INCOME);
  let hasExpenseUrl = !!props.getProperty(PROP_KEYS.URL_EXPENSE);

  // Auto-provision spreadsheet baru untuk user ini jika belum punya
  if (!hasIncomeUrl || !hasExpenseUrl) {
    const result = createSpreadsheetAuto();
    if (result.success) {
      hasIncomeUrl = true;
      hasExpenseUrl = true;
    }
  }

  const incStatus = getSpreadsheetStatus('income');
  const expStatus = getSpreadsheetStatus('expense');
  const incData = _getRawIncomeData();
  const expData = _getRawExpenseData();

  return {
    connected: incStatus.connected || expStatus.connected,
    hasData: incData.length > 0 || expData.length > 0,
    incomeConnected: incStatus.connected,
    expenseConnected: expStatus.connected,
  };
}

// ────────────────────────────────────────────────────────────
// SUBMIT TRANSAKSI (MUTATION WITH LOCK)
// ────────────────────────────────────────────────────────────

function submitIncome(data) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!data || !data.date || !data.customer || !data.type) {
      return { success: false, message: 'Data tidak lengkap. Mohon isi semua field wajib.' };
    }

    const weight = parseFloat(data.weight);
    const pricePerKg = parseFloat(data.pricePerKg);

    if (isNaN(weight) || weight <= 0) {
      return { success: false, message: 'Berat cucian harus lebih besar dari 0.' };
    }
    if (isNaN(pricePerKg) || pricePerKg < 0) {
      return { success: false, message: 'Harga per kg tidak boleh negatif.' };
    }

    const total = Math.round(weight * pricePerKg);

    const url = PropertiesService.getUserProperties().getProperty(PROP_KEYS.URL_INCOME);
    if (!url) {
      return { success: false, message: 'Spreadsheet Pemasukan belum terhubung. Silakan hubungkan di menu Settings.' };
    }

    const ss = SpreadsheetApp.openByUrl(url);
    let sheet = ss.getSheetByName('Income') || ss.getSheets()[0];
    _ensureHeaders(sheet, INCOME_HEADERS);

    const dateStr = _toDateStr(data.date);
    const cleanDateStr = dateStr.replace(/-/g, '');
    let invoiceNo = (data.invoice || '').toString().trim();

    if (!invoiceNo) {
      const lastRow = sheet.getLastRow();
      let todayCount = 0;
      if (lastRow > 1) {
        const dateValues = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
        dateValues.forEach(r => {
          if (_toDateStr(r[0]) === dateStr) todayCount++;
        });
      }
      invoiceNo = 'INV-' + cleanDateStr + '-' + String(todayCount + 1).padStart(3, '0');
    }

    const rowId = Utilities.getUuid();
    const newRow = [
      dateStr,
      invoiceNo,
      _escapeHtml(data.customer),
      _escapeHtml(data.type),
      weight,
      pricePerKg,
      total,
      _escapeHtml(data.payment || 'Tunai'),
      _escapeHtml(data.status || 'Lunas'),
      _escapeHtml(data.note || ''),
      rowId
    ];

    sheet.appendRow(newRow);
    _clearCache();

    return {
      success: true,
      message: 'Pemasukan berhasil disimpan! (Invoice: ' + invoiceNo + ')',
      invoice: invoiceNo,
      total: total,
    };
  } catch (err) {
    return { success: false, message: 'Gagal menyimpan pemasukan: ' + err.message };
  } finally {
    lock.releaseLock();
  }
}

function submitExpense(data) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!data || !data.date || !data.category || !data.item) {
      return { success: false, message: 'Data tidak lengkap. Mohon isi semua field wajib.' };
    }

    const qty = parseFloat(data.qty) || 1;
    const price = parseFloat(data.price);

    if (qty <= 0) {
      return { success: false, message: 'Jumlah barang harus minimal 1.' };
    }
    if (isNaN(price) || price < 0) {
      return { success: false, message: 'Harga satuan tidak boleh negatif.' };
    }

    const total = Math.round(qty * price);

    const url = PropertiesService.getUserProperties().getProperty(PROP_KEYS.URL_EXPENSE);
    if (!url) {
      return { success: false, message: 'Spreadsheet Pengeluaran belum terhubung. Silakan hubungkan di menu Settings.' };
    }

    const ss = SpreadsheetApp.openByUrl(url);
    let sheet = ss.getSheetByName('Expense') || ss.getSheets()[0];
    _ensureHeaders(sheet, EXPENSE_HEADERS);

    const dateStr = _toDateStr(data.date);

    const rowId = Utilities.getUuid();
    const newRow = [
      dateStr,
      _escapeHtml(data.category),
      _escapeHtml(data.item),
      qty,
      price,
      total,
      _escapeHtml(data.supplier || ''),
      _escapeHtml(data.note || ''),
      rowId
    ];

    sheet.appendRow(newRow);
    _clearCache();

    return {
      success: true,
      message: 'Pengeluaran berhasil disimpan!',
      total: total,
    };
  } catch (err) {
    return { success: false, message: 'Gagal menyimpan pengeluaran: ' + err.message };
  } finally {
    lock.releaseLock();
  }
}

// ────────────────────────────────────────────────────────────
// DATA FETCHERS
// ────────────────────────────────────────────────────────────

function _clearCache() {
  const cache = CacheService.getUserCache();
  cache.removeAll(['income_raw', 'expense_raw', 'dashboard_data', 'analytics_data', 'charts_data']);
}

function _getRawIncomeData() {
  const cacheKey = 'income_raw';
  const cache    = CacheService.getUserCache();
  const cached   = cache.get(cacheKey);

  if (cached) return JSON.parse(cached);

  const url = PropertiesService.getUserProperties().getProperty(PROP_KEYS.URL_INCOME);
  if (!url) return [];

  try {
    const ss    = SpreadsheetApp.openByUrl(url);
    const sheet = ss.getSheetByName('Income') || ss.getSheets()[0];
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return [];

    const numCols = Math.min(sheet.getLastColumn(), 11);
    const rows = sheet.getRange(2, 1, lastRow - 1, numCols).getValues();

    const data = rows
      .filter(r => r[INCOME_COLS.date] || r[INCOME_COLS.total])
      .map(r => ({
        date      : _toDateStr(r[INCOME_COLS.date]),
        invoice   : _escapeHtml(r[INCOME_COLS.invoice]   ? r[INCOME_COLS.invoice].toString()   : ''),
        customer  : _escapeHtml(r[INCOME_COLS.customer]  ? r[INCOME_COLS.customer].toString()  : ''),
        type      : _escapeHtml(r[INCOME_COLS.type]      ? r[INCOME_COLS.type].toString()      : ''),
        weight    : parseFloat(r[INCOME_COLS.weight])    || 0,
        pricePerKg: parseFloat(r[INCOME_COLS.pricePerKg])|| 0,
        total     : parseFloat(r[INCOME_COLS.total])     || 0,
        payment   : _escapeHtml(r[INCOME_COLS.payment]   ? r[INCOME_COLS.payment].toString()   : ''),
        status    : _escapeHtml(r[INCOME_COLS.status]    ? r[INCOME_COLS.status].toString()    : ''),
        note      : _escapeHtml(r[INCOME_COLS.note]      ? r[INCOME_COLS.note].toString()      : ''),
        id        : r[INCOME_COLS.id] ? r[INCOME_COLS.id].toString() : '',
      }));

    cache.put(cacheKey, JSON.stringify(data), CACHE_TTL);
    return data;
  } catch (err) {
    Logger.log('Error fetching income data: ' + err.message);
    return [];
  }
}

function _getRawExpenseData() {
  const cacheKey = 'expense_raw';
  const cache    = CacheService.getUserCache();
  const cached   = cache.get(cacheKey);

  if (cached) return JSON.parse(cached);

  const url = PropertiesService.getUserProperties().getProperty(PROP_KEYS.URL_EXPENSE);
  if (!url) return [];

  try {
    const ss    = SpreadsheetApp.openByUrl(url);
    const sheet = ss.getSheetByName('Expense') || ss.getSheets()[0];
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return [];

    const numCols = Math.min(sheet.getLastColumn(), 9);
    const rows = sheet.getRange(2, 1, lastRow - 1, numCols).getValues();

    const data = rows
      .filter(r => r[EXPENSE_COLS.date] || r[EXPENSE_COLS.total])
      .map(r => ({
        date    : _toDateStr(r[EXPENSE_COLS.date]),
        category: _escapeHtml(r[EXPENSE_COLS.category] ? r[EXPENSE_COLS.category].toString() : ''),
        item    : _escapeHtml(r[EXPENSE_COLS.item]     ? r[EXPENSE_COLS.item].toString()     : ''),
        qty     : parseFloat(r[EXPENSE_COLS.qty])      || 0,
        price   : parseFloat(r[EXPENSE_COLS.price])    || 0,
        total   : parseFloat(r[EXPENSE_COLS.total])    || 0,
        supplier: _escapeHtml(r[EXPENSE_COLS.supplier] ? r[EXPENSE_COLS.supplier].toString() : ''),
        note    : _escapeHtml(r[EXPENSE_COLS.note]     ? r[EXPENSE_COLS.note].toString()     : ''),
        id      : r[EXPENSE_COLS.id] ? r[EXPENSE_COLS.id].toString() : '',
      }));

    cache.put(cacheKey, JSON.stringify(data), CACHE_TTL);
    return data;
  } catch (err) {
    Logger.log('Error fetching expense data: ' + err.message);
    return [];
  }
}

function deleteIncomeRow(rowId) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const url = PropertiesService.getUserProperties().getProperty(PROP_KEYS.URL_INCOME);
    if (!url) return { success: false, message: 'Spreadsheet belum terhubung.' };

    const ss = SpreadsheetApp.openByUrl(url);
    const sheet = ss.getSheetByName('Income') || ss.getSheets()[0];
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return { success: false, message: 'Data tidak ditemukan.' };

    const ids = sheet.getRange(2, INCOME_COLS.id + 1, lastRow - 1, 1).getValues();
    const idx = ids.findIndex(r => r[0] === rowId);
    if (idx === -1) return { success: false, message: 'Data tidak ditemukan.' };

    sheet.deleteRow(idx + 2);
    _clearCache();
    return { success: true, message: 'Data pemasukan berhasil dihapus.' };
  } catch (err) {
    return { success: false, message: 'Gagal menghapus: ' + err.message };
  } finally {
    lock.releaseLock();
  }
}

function deleteExpenseRow(rowId) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const url = PropertiesService.getUserProperties().getProperty(PROP_KEYS.URL_EXPENSE);
    if (!url) return { success: false, message: 'Spreadsheet belum terhubung.' };

    const ss = SpreadsheetApp.openByUrl(url);
    const sheet = ss.getSheetByName('Expense') || ss.getSheets()[0];
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return { success: false, message: 'Data tidak ditemukan.' };

    const ids = sheet.getRange(2, EXPENSE_COLS.id + 1, lastRow - 1, 1).getValues();
    const idx = ids.findIndex(r => r[0] === rowId);
    if (idx === -1) return { success: false, message: 'Data tidak ditemukan.' };

    sheet.deleteRow(idx + 2);
    _clearCache();
    return { success: true, message: 'Data pengeluaran berhasil dihapus.' };
  } catch (err) {
    return { success: false, message: 'Gagal menghapus: ' + err.message };
  } finally {
    lock.releaseLock();
  }
}

function deleteAllData() {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const props = PropertiesService.getUserProperties();
    const urlIncome  = props.getProperty(PROP_KEYS.URL_INCOME);
    const urlExpense = props.getProperty(PROP_KEYS.URL_EXPENSE);

    if (urlIncome) {
      const ss = SpreadsheetApp.openByUrl(urlIncome);
      const sheet = ss.getSheetByName('Income') || ss.getSheets()[0];
      const lastRow = sheet.getLastRow();
      if (lastRow > 1) sheet.deleteRows(2, lastRow - 1);
    }

    if (urlExpense) {
      const ss = SpreadsheetApp.openByUrl(urlExpense);
      const sheet = ss.getSheetByName('Expense') || ss.getSheets()[0];
      const lastRow = sheet.getLastRow();
      if (lastRow > 1) sheet.deleteRows(2, lastRow - 1);
    }

    _clearCache();
    return { success: true, message: 'Semua data pemasukan dan pengeluaran berhasil dihapus.' };
  } catch (err) {
    return { success: false, message: 'Gagal menghapus data: ' + err.message };
  } finally {
    lock.releaseLock();
  }
}

function _applyFilters(rows, filters) {
  if (!filters || !filters.type || filters.type === 'all') return rows;

  return rows.filter(row => {
    const d = new Date(row.date);
    if (isNaN(d.getTime())) return false;

    switch (filters.type) {
      case 'day':
        return row.date === filters.date;
      case 'week': {
        const from = new Date(filters.from);
        const to   = new Date(filters.to);
        return d >= from && d <= to;
      }
      case 'month':
        return d.getFullYear() === parseInt(filters.year) && (d.getMonth() + 1) === parseInt(filters.month);
      case 'year':
        return d.getFullYear() === parseInt(filters.year);
      case 'custom': {
        const from = new Date(filters.from);
        const to   = new Date(filters.to);
        return d >= from && d <= to;
      }
      default:
        return true;
    }
  });
}

function getDashboardData(filters) {
  try {
    const rawIncome  = _getRawIncomeData();
    const rawExpense = _getRawExpenseData();
    const hasData    = rawIncome.length > 0 || rawExpense.length > 0;

    const incomeData  = _applyFilters(rawIncome,  filters);
    const expenseData = _applyFilters(rawExpense, filters);

    const totalIncome  = incomeData.reduce((s, r)  => s + r.total, 0);
    const totalExpense = expenseData.reduce((s, r) => s + r.total, 0);
    const grossProfit  = totalIncome;
    const netProfit    = totalIncome - totalExpense;
    const margin       = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;

    const invoices  = new Set(incomeData.map(r => r.invoice)).size;
    const customers = new Set(incomeData.map(r => r.customer)).size;

    const today     = _toDateStr(new Date());
    const nowMonth  = new Date().getMonth() + 1;
    const nowYear   = new Date().getFullYear();
    const todayTx   = incomeData.filter(r => r.date === today).length;
    const monthTx   = incomeData.filter(r => {
      const d = new Date(r.date);
      return d.getFullYear() === nowYear && (d.getMonth() + 1) === nowMonth;
    }).length;

    const uniqueDays = new Set(incomeData.map(r => r.date)).size || 1;
    const avgDaily   = totalIncome / uniqueDays;

    const maxExpense = expenseData.length
      ? expenseData.reduce((max, r) => r.total > max.total ? r : max, expenseData[0])
      : null;

    const catTotals = {};
    expenseData.forEach(r => { catTotals[r.category] = (catTotals[r.category] || 0) + r.total; });
    const topCategory = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0] || null;

    return {
      hasData: hasData,
      kpi: {
        totalIncome    : totalIncome,
        totalExpense   : totalExpense,
        grossProfit    : grossProfit,
        netProfit      : netProfit,
        profitMargin   : margin,
        invoiceCount   : invoices,
        customerCount  : customers,
        todayTx        : todayTx,
        monthTx        : monthTx,
        avgDailyRevenue: avgDaily,
        maxExpense     : maxExpense ? maxExpense.total : 0,
        maxExpenseName : maxExpense ? maxExpense.item  : '-',
        topCategory    : topCategory ? topCategory[0] : '-',
        topCategoryAmt : topCategory ? topCategory[1] : 0,
      },
      quickSummary: _getQuickSummary(incomeData, expenseData),
      incomeTable : incomeData.slice(-100).reverse(),
      expenseTable: expenseData.slice(-100).reverse(),
    };
  } catch (err) {
    return { error: err.message };
  }
}

function _getQuickSummary(incomeData, expenseData) {
  const now       = new Date();
  const todayStr  = _toDateStr(now);
  const weekStart = _toDateStr(_getWeekStart(now));
  const monthNum  = now.getMonth() + 1;
  const yearNum   = now.getFullYear();

  const todayIncome  = incomeData.filter(r => r.date === todayStr).reduce((s, r) => s + r.total, 0);
  const todayExpense = expenseData.filter(r => r.date === todayStr).reduce((s, r) => s + r.total, 0);

  const weekIncome  = incomeData.filter(r => r.date >= weekStart && r.date <= todayStr).reduce((s, r) => s + r.total, 0);
  const weekExpense = expenseData.filter(r => r.date >= weekStart && r.date <= todayStr).reduce((s, r) => s + r.total, 0);

  const monthIncome  = incomeData.filter(r => { const d = new Date(r.date); return d.getFullYear() === yearNum && (d.getMonth()+1) === monthNum; }).reduce((s, r) => s + r.total, 0);
  const monthExpense = expenseData.filter(r => { const d = new Date(r.date); return d.getFullYear() === yearNum && (d.getMonth()+1) === monthNum; }).reduce((s, r) => s + r.total, 0);

  const dayTotals = {};
  incomeData.forEach(r => { dayTotals[r.date] = (dayTotals[r.date] || 0) + r.total; });
  const sortedDays = Object.entries(dayTotals).sort((a, b) => b[1] - a[1]);
  const busiestDay  = sortedDays[0]  || null;
  const quietestDay = sortedDays[sortedDays.length - 1] || null;

  return {
    today    : { income: todayIncome,  expense: todayExpense,  profit: todayIncome  - todayExpense  },
    week     : { income: weekIncome,   expense: weekExpense,   profit: weekIncome   - weekExpense   },
    month    : { income: monthIncome,  expense: monthExpense,  profit: monthIncome  - monthExpense  },
    busiestDay : busiestDay  ? { date: busiestDay[0],  amount: busiestDay[1]  } : null,
    quietestDay: quietestDay ? { date: quietestDay[0], amount: quietestDay[1] } : null,
  };
}

function getCharts(filters) {
  try {
    const incomeData  = _applyFilters(_getRawIncomeData(),  filters);
    const expenseData = _applyFilters(_getRawExpenseData(), filters);

    return {
      monthlyRevenue      : _chartMonthlyRevenue(incomeData),
      monthlyExpense      : _chartMonthlyExpense(expenseData),
      revenueVsExpense    : _chartRevenueVsExpense(incomeData, expenseData),
      expenseCategory     : _chartExpenseCategory(expenseData),
      profitTrend         : _chartProfitTrend(incomeData, expenseData),
      topExpense          : _chartTopExpense(expenseData),
      cashFlow            : _chartCashFlow(incomeData, expenseData),
      revenueByPayment    : _chartRevenueByPayment(incomeData),
      revenueByLaundryType: _chartRevenueByType(incomeData),
      expenseBySupplier   : _chartExpenseBySupplier(expenseData),
      expenseByMonth      : _chartExpenseByMonth(expenseData),
      revenuePerWeek      : _chartRevenuePerWeek(incomeData),
      revenuePerCustomer  : _chartRevenuePerCustomer(incomeData),
      profitMarginTrend   : _chartProfitMarginTrend(incomeData, expenseData),
    };
  } catch (err) {
    return { error: err.message };
  }
}

function _chartMonthlyRevenue(data) {
  const map = {};
  data.forEach(r => { const k = r.date ? r.date.substring(0, 7) : ''; if (k) map[k] = (map[k] || 0) + r.total; });
  const sorted = Object.entries(map).sort((a, b) => a[0].localeCompare(b[0]));
  return { labels: sorted.map(e => e[0]), values: sorted.map(e => e[1]) };
}

function _chartMonthlyExpense(data) {
  const map = {};
  data.forEach(r => { const k = r.date ? r.date.substring(0, 7) : ''; if (k) map[k] = (map[k] || 0) + r.total; });
  const sorted = Object.entries(map).sort((a, b) => a[0].localeCompare(b[0]));
  return { labels: sorted.map(e => e[0]), values: sorted.map(e => e[1]) };
}

function _chartRevenueVsExpense(incomeData, expenseData) {
  const allMonths = new Set();
  incomeData.forEach(r  => { if (r.date) allMonths.add(r.date.substring(0, 7)); });
  expenseData.forEach(r => { if (r.date) allMonths.add(r.date.substring(0, 7)); });
  const months = Array.from(allMonths).sort();

  const revMap = {}; incomeData.forEach(r  => { const k = r.date ? r.date.substring(0,7) : ''; if(k) revMap[k] = (revMap[k]||0) + r.total; });
  const expMap = {}; expenseData.forEach(r => { const k = r.date ? r.date.substring(0,7) : ''; if(k) expMap[k] = (expMap[k]||0) + r.total; });

  return { labels: months, revenue: months.map(m => revMap[m] || 0), expense: months.map(m => expMap[m] || 0) };
}

function _chartExpenseCategory(data) {
  const map = {};
  data.forEach(r => { map[r.category || 'Lainnya'] = (map[r.category || 'Lainnya'] || 0) + r.total; });
  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);
  return { labels: sorted.map(e => e[0]), values: sorted.map(e => e[1]) };
}

function _chartProfitTrend(incomeData, expenseData) {
  const allDates = new Set();
  incomeData.forEach(r  => { if (r.date) allDates.add(r.date); });
  expenseData.forEach(r => { if (r.date) allDates.add(r.date); });
  const dates = Array.from(allDates).sort();

  const revMap = {}; incomeData.forEach(r  => { revMap[r.date]  = (revMap[r.date]  || 0) + r.total; });
  const expMap = {}; expenseData.forEach(r => { expMap[r.date] = (expMap[r.date] || 0) + r.total; });

  return { labels: dates, values: dates.map(d => (revMap[d] || 0) - (expMap[d] || 0)) };
}

function _chartTopExpense(data) {
  const map = {};
  data.forEach(r => { map[r.item || r.category] = (map[r.item || r.category] || 0) + r.total; });
  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 10);
  return { labels: sorted.map(e => e[0]), values: sorted.map(e => e[1]) };
}

function _chartCashFlow(incomeData, expenseData) {
  const allDates = new Set();
  incomeData.forEach(r  => { if (r.date) allDates.add(r.date); });
  expenseData.forEach(r => { if (r.date) allDates.add(r.date); });
  const dates = Array.from(allDates).sort();

  const revMap = {}; incomeData.forEach(r  => { revMap[r.date]  = (revMap[r.date]  || 0) + r.total; });
  const expMap = {}; expenseData.forEach(r => { expMap[r.date] = (expMap[r.date] || 0) + r.total; });

  let cumulative = 0;
  const values = dates.map(d => {
    cumulative += (revMap[d] || 0) - (expMap[d] || 0);
    return cumulative;
  });

  return { labels: dates, values };
}

function _chartRevenueByPayment(data) {
  const map = {};
  data.forEach(r => { map[r.payment || 'Lainnya'] = (map[r.payment || 'Lainnya'] || 0) + r.total; });
  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);
  return { labels: sorted.map(e => e[0]), values: sorted.map(e => e[1]) };
}

function _chartRevenueByType(data) {
  const map = {};
  data.forEach(r => { map[r.type || 'Lainnya'] = (map[r.type || 'Lainnya'] || 0) + r.total; });
  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);
  return { labels: sorted.map(e => e[0]), values: sorted.map(e => e[1]) };
}

function _chartExpenseBySupplier(data) {
  const map = {};
  data.forEach(r => { map[r.supplier || 'Tidak Diketahui'] = (map[r.supplier || 'Tidak Diketahui'] || 0) + r.total; });
  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return { labels: sorted.map(e => e[0]), values: sorted.map(e => e[1]) };
}

function _chartExpenseByMonth(data) {
  const MONTHS = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  const map = {};
  data.forEach(r => {
    if (!r.date) return;
    const m = new Date(r.date).getMonth();
    map[MONTHS[m]] = (map[MONTHS[m]] || 0) + r.total;
  });
  return { labels: MONTHS, values: MONTHS.map(m => map[m] || 0) };
}

function _chartRevenuePerWeek(data) {
  const map = {};
  data.forEach(r => {
    if (!r.date) return;
    const weekStart = _toDateStr(_getWeekStart(new Date(r.date)));
    map[weekStart] = (map[weekStart] || 0) + r.total;
  });
  const sorted = Object.entries(map).sort((a, b) => a[0].localeCompare(b[0])).slice(-12);
  return { labels: sorted.map(e => e[0]), values: sorted.map(e => e[1]) };
}

function _chartRevenuePerCustomer(data) {
  const map = {};
  data.forEach(r => { map[r.customer || 'Unknown'] = (map[r.customer || 'Unknown'] || 0) + r.total; });
  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 10);
  return { labels: sorted.map(e => e[0]), values: sorted.map(e => e[1]) };
}

function _chartProfitMarginTrend(incomeData, expenseData) {
  const allMonths = new Set();
  incomeData.forEach(r  => { if (r.date) allMonths.add(r.date.substring(0, 7)); });
  expenseData.forEach(r => { if (r.date) allMonths.add(r.date.substring(0, 7)); });
  const months = Array.from(allMonths).sort();

  const revMap = {}; incomeData.forEach(r  => { const k = r.date?r.date.substring(0,7):''; if(k) revMap[k]=(revMap[k]||0)+r.total; });
  const expMap = {}; expenseData.forEach(r => { const k = r.date?r.date.substring(0,7):''; if(k) expMap[k]=(expMap[k]||0)+r.total; });

  return {
    labels: months,
    values: months.map(m => {
      const rev = revMap[m] || 0;
      const exp = expMap[m] || 0;
      return rev > 0 ? parseFloat((((rev - exp) / rev) * 100).toFixed(2)) : 0;
    }),
  };
}

function getAnalytics(filters) {
  try {
    const rawIncome  = _getRawIncomeData();
    const rawExpense = _getRawExpenseData();
    const hasData    = rawIncome.length > 0 || rawExpense.length > 0;

    const incomeData  = _applyFilters(rawIncome,  filters);
    const expenseData = _applyFilters(rawExpense, filters);

    const totalIncome  = incomeData.reduce((s, r)  => s + r.total, 0);
    const totalExpense = expenseData.reduce((s, r) => s + r.total, 0);
    const netProfit    = totalIncome - totalExpense;
    const margin       = totalIncome > 0 ? (netProfit / totalIncome * 100) : 0;

    const mid      = Math.floor(incomeData.length / 2);
    const prevIncome = incomeData.slice(0, mid).reduce((s, r) => s + r.total, 0);
    const currIncome = incomeData.slice(mid).reduce((s, r) => s + r.total, 0);
    const revenueChange = prevIncome > 0 ? ((currIncome - prevIncome) / prevIncome * 100) : 0;

    const midE       = Math.floor(expenseData.length / 2);
    const prevExpense = expenseData.slice(0, midE).reduce((s, r) => s + r.total, 0);
    const currExpense = expenseData.slice(midE).reduce((s, r) => s + r.total, 0);
    const expenseChange = prevExpense > 0 ? ((currExpense - prevExpense) / prevExpense * 100) : 0;

    const custMap = {};
    incomeData.forEach(r => { custMap[r.customer] = (custMap[r.customer] || 0) + r.total; });
    const topCustomers = Object.entries(custMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

    const typeMap = {};
    incomeData.forEach(r => { typeMap[r.type] = (typeMap[r.type] || 0) + r.total; });
    const topTypes = Object.entries(typeMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

    const dayMap = {};
    incomeData.forEach(r => { dayMap[r.date] = (dayMap[r.date] || 0) + r.total; });
    const sortedDays  = Object.entries(dayMap).sort((a, b) => b[1] - a[1]);
    const busiestDay  = sortedDays[0]  || null;
    const quietestDay = sortedDays[sortedDays.length - 1] || null;

    const totalWeight    = incomeData.reduce((s, r) => s + r.weight, 0);
    const avgWeight      = incomeData.length ? (totalWeight / incomeData.length) : 0;
    const totalPricePerKg = incomeData.reduce((s, r) => s + r.pricePerKg, 0);
    const avgPricePerKg  = incomeData.length ? (totalPricePerKg / incomeData.length) : 0;

    const catMap = {};
    expenseData.forEach(r => { catMap[r.category] = (catMap[r.category] || 0) + r.total; });
    const topCategories = Object.entries(catMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

    const supMap = {};
    expenseData.forEach(r => { supMap[r.supplier] = (supMap[r.supplier] || 0) + r.total; });
    const topSuppliers = Object.entries(supMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

    const prediction = _predictMonthEnd(incomeData, expenseData);

    return {
      hasData,
      totalIncome, totalExpense, netProfit, margin,
      revenueChange   : parseFloat(revenueChange.toFixed(2)),
      expenseChange   : parseFloat(expenseChange.toFixed(2)),
      topCustomers,
      topTypes,
      busiestDay,
      quietestDay,
      avgWeight       : parseFloat(avgWeight.toFixed(2)),
      avgPricePerKg   : parseFloat(avgPricePerKg.toFixed(0)),
      topCategories,
      topSuppliers,
      prediction,
      fullIncomeTable : incomeData.reverse(),
      fullExpenseTable: expenseData.reverse(),
    };
  } catch (err) {
    return { error: err.message };
  }
}

function _predictMonthEnd(incomeData, expenseData) {
  const now      = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const dayOfMonth  = now.getDate();

  const monthIncome = incomeData.filter(r => {
    const d = new Date(r.date);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  }).reduce((s, r) => s + r.total, 0);

  const monthExpense = expenseData.filter(r => {
    const d = new Date(r.date);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  }).reduce((s, r) => s + r.total, 0);

  const dailyIncome  = dayOfMonth > 0 ? monthIncome  / dayOfMonth : 0;
  const dailyExpense = dayOfMonth > 0 ? monthExpense / dayOfMonth : 0;

  return {
    projectedIncome : dailyIncome  * daysInMonth,
    projectedExpense: dailyExpense * daysInMonth,
    projectedProfit : (dailyIncome - dailyExpense) * daysInMonth,
    daysElapsed     : dayOfMonth,
    daysTotal       : daysInMonth,
  };
}

function searchData(query, type) {
  try {
    if (!query || !query.trim()) return [];
    const q    = query.toString().toLowerCase().trim();
    const data = type === 'income' ? _getRawIncomeData() : _getRawExpenseData();

    return data.filter(r =>
      Object.values(r).some(v => v && v.toString().toLowerCase().includes(q))
    ).slice(0, 50);
  } catch (err) {
    return [];
  }
}

function refreshData(filters) {
  _clearCache();
  return getDashboardData(filters);
}

// ────────────────────────────────────────────────────────────
// EXPORT CSV WITH UTF-8 BOM (\uFEFF)
// ────────────────────────────────────────────────────────────

function exportWithFilter(type, filters) {
  try {
    const rawData = type === 'income' ? _getRawIncomeData() : _getRawExpenseData();
    const data    = _applyFilters(rawData, filters);
    
    const headers = type === 'income' ? INCOME_HEADERS : EXPENSE_HEADERS;

    const rows  = data.map(r => {
      if (type === 'income') {
        return [
          r.date,
          '"' + r.invoice + '"',
          '"' + r.customer + '"',
          '"' + r.type + '"',
          r.weight,
          r.pricePerKg,
          r.total,
          '"' + r.payment + '"',
          '"' + r.status + '"',
          '"' + (r.note || '') + '"'
        ].join(',');
      } else {
        return [
          r.date,
          '"' + r.category + '"',
          '"' + r.item + '"',
          r.qty,
          r.price,
          r.total,
          '"' + (r.supplier || '') + '"',
          '"' + (r.note || '') + '"'
        ].join(',');
      }
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
    const bytes = Utilities.newBlob(csvContent, 'text/csv;charset=utf-8', 'laundry_' + type + '.csv').getBytes();
    const b64   = Utilities.base64Encode(bytes);

    return {
      success : true,
      filename: 'laundry_' + type + '_' + _toDateStr(new Date()) + '.csv',
      content : b64,
      mimeType: 'text/csv',
    };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

function exportExcel(type) {
  return exportWithFilter(type, { type: 'all' });
}

function exportPDF() {
  return { success: true, action: 'print' };
}

// ────────────────────────────────────────────────────────────
// SETTINGS MANAGEMENT
// ────────────────────────────────────────────────────────────

const DEFAULT_SETTINGS = {
  theme           : 'auto',
  refreshInterval : 5,
  currency        : 'IDR',
  language        : 'id',
  animation       : true,
  chartAnimation  : true,
};

function getSettings() {
  try {
    const stored = PropertiesService.getUserProperties().getProperty(PROP_KEYS.SETTINGS);
    if (stored) {
      return Object.assign({}, DEFAULT_SETTINGS, JSON.parse(stored));
    }
    return DEFAULT_SETTINGS;
  } catch (err) {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(settings) {
  try {
    const merged = Object.assign({}, DEFAULT_SETTINGS, settings);
    const lock   = LockService.getScriptLock();
    lock.waitLock(5000);
    PropertiesService.getUserProperties().setProperty(PROP_KEYS.SETTINGS, JSON.stringify(merged));
    lock.releaseLock();
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

function getAppInfo() {
  return {
    name       : APP_NAME,
    version    : APP_VERSION,
    deployment : 'Google Apps Script Web App',
    database   : 'Google Spreadsheet',
    license    : 'MIT',
    architecture: 'SPA Single-Page Architecture – HTML + CSS + Vanilla JS + GAS',
  };
}

// ────────────────────────────────────────────────────────────
// UTILITY HELPERS
// ────────────────────────────────────────────────────────────

function _toDateStr(value) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d.getTime())) return value.toString();
  const y  = d.getFullYear();
  const m  = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + dd;
}

function _getWeekStart(date) {
  const d   = new Date(date);
  const day = d.getDay();
  const diff = (day === 0) ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

function _escapeHtml(str) {
  if (!str) return '';
  return str.toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
