/**
 * Options Page Script - Manage keyboard shortcut settings
 */

// Default shortcuts
const DEFAULT_SHORTCUTS = {
  'copy-with-params': 'Ctrl+Alt+C',
  'copy-without-params': 'Ctrl+Alt+X'
};

/**
 * Validate shortcut format
 * Valid formats: Ctrl+Alt+Key, Alt+Shift+Key
 */
function validateShortcut(shortcut) {
  if (!shortcut || typeof shortcut !== 'string') {
    return { valid: false, error: 'Shortcut cannot be empty' };
  }

  const trimmed = shortcut.trim();
  
  // Check basic format
  const parts = trimmed.split('+');
  if (parts.length < 2 || parts.length > 3) {
    return { 
      valid: false, 
      error: 'Format: Ctrl+Alt+Key or Alt+Shift+Key'
    };
  }

  // Validate modifier keys
  const validModifiers = ['Ctrl', 'Alt', 'Command', 'MacCtrl'];
  const modifier = parts[0].trim();
  
  if (!validModifiers.includes(modifier)) {
    return { 
      valid: false, 
      error: `Invalid modifier: ${modifier}. Use Ctrl, Alt, Command, or MacCtrl`
    };
  }

  // Check for Shift (optional)
  let key = '';
  if (parts.length === 3) {
    const shift = parts[1].trim();
    if (shift !== 'Shift') {
      return { 
        valid: false, 
        error: 'Middle key must be "Shift" or omit it'
      };
    }
    key = parts[2].trim();
  } else {
    key = parts[1].trim();
  }

  // Validate key
  const validKeys = /^[A-Z]$|^[0-9]$|^F[1-9]|^F1[0-2]$|^Comma$|^Period$|^Home$|^End$|^PageUp$|^PageDown$|^Space$|^Delete$|^Insert$/;
  if (!validKeys.test(key)) {
    return { 
      valid: false, 
      error: 'Invalid key. Use A-Z, 0-9, F1-F12, Comma, Period, Home, End, PageUp, PageDown, Space, Delete, Insert'
    };
  }

  return { valid: true, error: '' };
}

/**
 * Load shortcuts from storage
 */
async function loadShortcuts() {
  const result = await browser.storage.sync.get('shortcuts');
  return result.shortcuts || DEFAULT_SHORTCUTS;
}

/**
 * Display shortcuts in input fields
 */
async function displayShortcuts() {
  const shortcuts = await loadShortcuts();
  
  document.getElementById('shortcut-with-params').value = shortcuts['copy-with-params'] || DEFAULT_SHORTCUTS['copy-with-params'];
  document.getElementById('shortcut-without-params').value = shortcuts['copy-without-params'] || DEFAULT_SHORTCUTS['copy-without-params'];
  
  // Clear error messages
  document.getElementById('error-with-params').textContent = '';
  document.getElementById('error-without-params').textContent = '';
}

/**
 * Save shortcuts to storage
 */
async function saveShortcuts() {
  const withParams = document.getElementById('shortcut-with-params').value.trim();
  const withoutParams = document.getElementById('shortcut-without-params').value.trim();

  // Validate both shortcuts
  const validation1 = validateShortcut(withParams);
  const validation2 = validateShortcut(withoutParams);

  const errorWith = document.getElementById('error-with-params');
  const errorWithout = document.getElementById('error-without-params');

  errorWith.textContent = validation1.error;
  errorWithout.textContent = validation2.error;

  if (!validation1.valid || !validation2.valid) {
    showNotification('Please fix the errors above', false);
    return;
  }

  // Check for duplicates
  if (withParams === withoutParams) {
    showNotification('Both shortcuts cannot be the same', false);
    errorWith.textContent = 'Shortcut is duplicate';
    errorWithout.textContent = 'Shortcut is duplicate';
    return;
  }

  // Normalize shortcuts
  const shortcuts = {
    'copy-with-params': withParams,
    'copy-without-params': withoutParams
  };

  try {
    await browser.storage.sync.set({ shortcuts });
    showNotification('✓ Settings saved successfully!', true);
  } catch (e) {
    console.error('Failed to save:', e);
    showNotification('Failed to save settings', false);
  }
}

/**
 * Reset to default shortcuts
 */
async function resetToDefaults() {
  if (confirm('Reset all shortcuts to defaults?\n\nWith Params: Ctrl+Alt+C\nWithout Params: Ctrl+Alt+X')) {
    await browser.storage.sync.set({ shortcuts: DEFAULT_SHORTCUTS });
    await displayShortcuts();
    showNotification('✓ Reset to default shortcuts', true);
  }
}

/**
 * Show notification message
 */
function showNotification(message, isSuccess = true) {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.className = `notification ${isSuccess ? 'success' : 'error'}`;
  notification.style.display = 'block';

  setTimeout(() => {
    notification.style.display = 'none';
  }, 4000);
}

/**
 * Initialize page
 */
document.addEventListener('DOMContentLoaded', () => {
  displayShortcuts();
  
  document.getElementById('saveBtn').addEventListener('click', saveShortcuts);
  document.getElementById('resetBtn').addEventListener('click', resetToDefaults);

  // Allow Enter key to save
  document.querySelectorAll('.shortcut-input').forEach(input => {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        saveShortcuts();
      }
    });
  });
});
