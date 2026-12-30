// Resolve the scene before the first paint so only one harbor illustration loads.
try {
  const stored = localStorage.getItem('bms-scene')
  if (stored === 'night' || (stored !== 'day' && matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.dataset.scene = 'night'
  }
} catch { /* Browsers that block local storage keep the daylight scene. */ }
