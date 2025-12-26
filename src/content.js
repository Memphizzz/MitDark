/*
 * MitID Dark Mode Fix
 * Adds a white border around the QR code so it's scannable in dark mode.
 * 
 * License: MIT
 * Source: https://github.com/Memphizzz/MitDark
 */
(function() {
  let border = null;
  let observer = null;
  let wasActive = false;

  function addBorder() {
    const container = document.getElementById('mitId');
    
    // MitID frame is gone
    if (!container) {
      if (wasActive) {
        // Auth complete, clean up
        observer.disconnect();
        observer = null;
        border = null;
      }
      return;
    }
    
    const iframe = document.getElementById('iframeContainer');
    if (!iframe)
        return;

    wasActive = true;

    // Already added and still there
    if (border && document.contains(border))
        return;

    border = document.createElement('div');
    border.style.cssText = `
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      top: 142px;
      width: 162px;
      height: 162px;
      border: 5px solid white;
      pointer-events: none;
      z-index: 999;
    `;
    container.appendChild(border);
  }

  // Watch for DOM changes
  observer = new MutationObserver(addBorder);
  observer.observe(document.body, { childList: true, subtree: true });
  
  // Initial check
  addBorder();
})();
