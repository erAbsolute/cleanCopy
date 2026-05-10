/**
 * Clean Copy - Firefox Extension Background Service Worker
 * Handles URL copying with and without parameters
 */

/**
 * Extract the full URL with parameters from active tab
 */
async function getFullUrl() {
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  if (tabs.length === 0) return null;
  return tabs[0].url;
}

/**
 * Remove query parameters and fragments from URL
 * Returns clean URL without trackers and parameters
 */
function getCleanUrl(fullUrl) {
  try {
    const url = new URL(fullUrl);
    // Clear search parameters and fragment
    url.search = '';
    url.hash = '';
    return url.toString();
  } catch (e) {
    console.error('Invalid URL:', fullUrl, e);
    return fullUrl;
  }
}

/**
 * Copy text to clipboard and show notification
 */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return { success: true, message: 'Copied to clipboard!' };
  } catch (err) {
    console.error('Failed to copy:', err);
    return { success: false, message: 'Failed to copy to clipboard' };
  }
}

/**
 * Handle copy-with-params command
 */
async function handleCopyWithParams() {
  const fullUrl = await getFullUrl();
  if (!fullUrl) {
    return { success: false, message: 'No active tab found' };
  }
  return await copyToClipboard(fullUrl);
}

/**
 * Handle copy-without-params command
 */
async function handleCopyWithoutParams() {
  const fullUrl = await getFullUrl();
  if (!fullUrl) {
    return { success: false, message: 'No active tab found' };
  }
  const cleanUrl = getCleanUrl(fullUrl);
  return await copyToClipboard(cleanUrl);
}

/**
 * Listen for keyboard command shortcuts
 */
console.log('Clean Copy background script loaded');
browser.commands.onCommand.addListener(async (command) => {
  console.log('Clean Copy command received:', command);
  if (command === 'copy-with-params') {
    console.log('Executing copy-with-params');
    await handleCopyWithParams();
  } else if (command === 'copy-without-params') {
    console.log('Executing copy-without-params');
    await handleCopyWithoutParams();
  }
});

/**
 * Listen for messages from popup and options pages
 */
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'copyWithParams') {
    handleCopyWithParams().then(sendResponse);
    return true; // Keep channel open for async response
  } else if (request.action === 'copyWithoutParams') {
    handleCopyWithoutParams().then(sendResponse);
    return true;
  }
});
