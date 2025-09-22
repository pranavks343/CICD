console.log('Clearing localStorage...'); localStorage.clear(); sessionStorage.clear(); console.log('Storage cleared. Refreshing page...'); setTimeout(() => window.location.href = '/login', 100);
