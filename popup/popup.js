/**
 * Popup Script - Handle button clicks and notifications
 */

/**
 * Show a notification message in the popup
 */
function showNotification(message, isSuccess = true) {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.className = `notification ${isSuccess ? 'success' : 'error'}`;
  notification.style.display = 'block';

  // Auto-hide notification after 3 seconds
  setTimeout(() => {
    notification.style.display = 'none';
  }, 3000);
}

/**
 * Send message to background script to copy with parameters
 */
document.getElementById('copyWithParams').addEventListener('click', async () => {
  const response = await browser.runtime.sendMessage({ action: 'copyWithParams' });
  if (response.success) {
    showNotification(response.message, true);
  } else {
    showNotification(response.message, false);
  }
});

/**
 * Send message to background script to copy without parameters
 */
document.getElementById('copyWithoutParams').addEventListener('click', async () => {
  const response = await browser.runtime.sendMessage({ action: 'copyWithoutParams' });
  if (response.success) {
    showNotification(response.message, true);
  } else {
    showNotification(response.message, false);
  }
});

/**
 * Open options page when Options button is clicked
 */
document.getElementById('openOptions').addEventListener('click', () => {
  browser.runtime.openOptionsPage();
});
