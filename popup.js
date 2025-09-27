// Simple working popup.js

let analysisResults = [];
let currentTab = null;

// WCAG Guidelines
const guidelines = [
  {
    id: 'alt-text',
    name: 'Alt Text for Images',
    code: '1.1.1',
    priority: 'High',
    solution: {
      title: "Add Alt Text",
      steps: [
        "Add meaningful alt attribute to all images",
        "Use empty alt=\"\" for decorative images",
        "Describe the image content or function concisely"
      ]
    }
  },
  {
    id: 'audio-control',
    name: 'Audio Control',
    code: '1.4.2',
    priority: 'High',
    solution: {
      title: "Provide Audio Controls",
      steps: [
        "Ensure autoplaying audio longer than 3s has pause/stop controls",
        "Use controls attribute on <audio> or custom controls",
        "Avoid autoplay wherever possible"
      ]
    }
  },
  {
    id: 'contrast-minimum',
    name: 'Contrast (Minimum)',
    code: '1.4.3',
    priority: 'High',
    solution: {
      title: "Improve Contrast",
      steps: [
        "Maintain at least 4.5:1 contrast ratio (3:1 for large text)",
        "Adjust foreground or background colors",
        "Use a contrast checker to verify"
      ]
    }
  },
  {
    id: 'text-resize',
    name: 'Text Resize',
    code: '1.4.4',
    priority: 'Medium',
    solution: {
      title: "Support Text Resize",
      steps: [
        "Use relative units (em, rem, %) for font sizes",
        "Avoid fixed-height containers that clip text",
        "Test with browser zoom at 200%"
      ]
    }
  },
  {
    id: 'images-of-text',
    name: 'Images of Text',
    code: '1.4.5',
    priority: 'Medium',
    solution: {
      title: "Avoid Images of Text",
      steps: [
        "Use real text instead of images wherever possible",
        "If unavoidable, ensure alt text describes the text",
        "Provide accessible alternatives"
      ]
    }
  },
  {
    id: 'reflow',
    name: 'Reflow',
    code: '1.4.10',
    priority: 'High',
    solution: {
      title: "Support Reflow",
      steps: [
        "Ensure content doesn’t require horizontal scrolling",
        "Use responsive layouts and media queries",
        "Check at 320px width (mobile view)"
      ]
    }
  },
  {
    id: 'non-text-contrast',
    name: 'Non-text Contrast',
    code: '1.4.11',
    priority: 'Medium',
    solution: {
      title: "Fix Non-text Contrast",
      steps: [
        "Ensure controls/icons have 3:1 contrast against background",
        "Adjust colors or add borders for visibility",
        "Test with buttons, form fields, and icons"
      ]
    }
  },
  {
    id: 'keyboard-access',
    name: 'Keyboard Access',
    code: '2.1.1',
    priority: 'High',
    solution: {
      title: "Ensure Keyboard Access",
      steps: [
        "All interactive elements must be focusable",
        "Avoid tabindex=\"-1\" unless intentional",
        "Test navigation using only the keyboard"
      ]
    }
  },
  {
    id: 'no-keyboard-trap',
    name: 'No Keyboard Trap',
    code: '2.1.2',
    priority: 'High',
    solution: {
      title: "Prevent Keyboard Traps",
      steps: [
        "Ensure focus can move in and out of all regions",
        "Provide escape methods for iframes or widgets",
        "Test using only the keyboard"
      ]
    }
  },
  {
    id: 'focus-order',
    name: 'Focus Order',
    code: '2.4.3',
    priority: 'Medium',
    solution: {
      title: "Fix Focus Order",
      steps: [
        "Follow a logical DOM order for focus navigation",
        "Avoid positive tabindex values",
        "Ensure modals and dialogs trap focus correctly"
      ]
    }
  },
  {
    id: 'focus-visible',
    name: 'Focus Visible',
    code: '2.4.7',
    priority: 'High',
    solution: {
      title: "Ensure Focus Visibility",
      steps: [
        "Don’t remove focus outlines in CSS",
        "Use clear visual styles for :focus state",
        "Test keyboard focus on all controls"
      ]
    }
  },
  {
    id: 'link-purpose',
    name: 'Link Purpose',
    code: '2.4.4',
    priority: 'Medium',
    solution: {
      title: "Improve Link Text",
      steps: [
        "Use descriptive link text (avoid 'click here')",
        "Add aria-label if extra context is needed",
        "Make purpose clear in context"
      ]
    }
  },
  {
    id: 'skip-link',
    name: 'Skip Link Presence',
    code: '2.4.1',
    priority: 'Medium',
    solution: {
      title: "Add Skip Links",
      steps: [
        "Provide 'Skip to main content' link at top",
        "Ensure it becomes visible on focus",
        "Link to the main content container"
      ]
    }
  },
  {
    id: 'heading-order',
    name: 'Heading Order',
    code: '1.3.1',
    priority: 'Medium',
    solution: {
      title: "Fix Heading Structure",
      steps: [
        "Use headings in sequential order (H1, H2, H3, etc.)",
        "Don’t skip heading levels",
        "Ensure headings reflect content hierarchy"
      ]
    }
  },
  {
    id: 'page-language',
    name: 'Language of Page',
    code: '3.1.1',
    priority: 'Medium',
    solution: {
      title: "Add Language Attribute",
      steps: [
        "Add lang attribute to the <html> element",
        "Use valid language codes (e.g., 'en')",
        "Update lang if content language changes"
      ]
    }
  },
  {
    id: 'language-of-parts',
    name: 'Language of Parts',
    code: '3.1.2',
    priority: 'Low',
    solution: {
      title: "Mark Language of Parts",
      steps: [
        "Use lang attribute on spans/sections of foreign text",
        "Ensure screen readers detect language correctly",
        "Provide translations where necessary"
      ]
    }
  },
  {
    id: 'form-labels',
    name: 'Labels or Instructions',
    code: '3.3.2',
    priority: 'High',
    solution: {
      title: "Add Labels",
      steps: [
        "Use <label> with for attribute for form controls",
        "Use aria-label or aria-labelledby if no visible label",
        "Ensure labels are descriptive and visible"
      ]
    }
  },
  {
    id: 'error-identification',
    name: 'Error Identification',
    code: '3.3.1',
    priority: 'High',
    solution: {
      title: "Identify Errors Clearly",
      steps: [
        "Show error messages for invalid input",
        "Link error messages with aria-describedby",
        "Provide specific guidance to fix errors"
      ]
    }
  },
  {
    id: 'unique-ids',
    name: 'Unique IDs (Parsing)',
    code: '4.1.1',
    priority: 'High',
    solution: {
      title: "Fix Duplicate IDs",
      steps: [
        "Ensure all IDs are unique within the page",
        "Replace or remove duplicate IDs",
        "Use classes for styling instead of IDs"
      ]
    }
  },
  {
    id: 'name-role-value',
    name: 'Name, Role, Value (ARIA)',
    code: '4.1.2',
    priority: 'High',
    solution: {
      title: "Fix ARIA Issues",
      steps: [
        "Ensure custom widgets expose role, name, and value",
        "Use correct ARIA attributes (aria-label, aria-labelledby)",
        "Avoid invalid or unnecessary ARIA usage"
      ]
    }
  }
];


// Simple check that runs directly in the page
function runAllChecks() {
  const issues = [];
  
  // Check 1: Alt text
  document.querySelectorAll('img').forEach((img, index) => {
    if (!img.hasAttribute('alt') || img.alt.trim() === '') {
      issues.push({
        type: 'alt-text',
        element: img.outerHTML,
        description: `Image #${index + 1} missing alt text`,
        severity: 'High'
      });
    }
  });

  // Check 2: Form labels
  document.querySelectorAll('input, textarea, select').forEach((input, index) => {
    if (input.type === 'hidden') return;
    const id = input.id;
    const hasLabel = id && document.querySelector(`label[for="${id}"]`);
    const hasAriaLabel = input.hasAttribute('aria-label') || input.hasAttribute('aria-labelledby');
    
    if (!hasLabel && !hasAriaLabel) {
      issues.push({
        type: 'form-labels',
        element: input.outerHTML,
        description: `Form control #${index + 1} lacks proper labeling`,
        severity: 'High'
      });
    }
  });

  // Check 3: Heading order
  const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  const levels = headings.map(h => parseInt(h.tagName[1]));
  
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] > levels[i - 1] + 1) {
      issues.push({
        type: 'heading-order',
        element: headings[i].outerHTML,
        description: `Heading level jumps from H${levels[i-1]} to H${levels[i]}`,
        severity: 'Medium'
      });
    }
  }

  // Check 4: Link purpose
  document.querySelectorAll('a').forEach((link, index) => {
    const text = link.textContent.trim();
    const ariaLabel = link.getAttribute('aria-label');
    
    if (!text && !ariaLabel) {
      issues.push({
        type: 'link-purpose',
        element: link.outerHTML,
        description: `Link #${index + 1} has no accessible name`,
        severity: 'Medium'
      });
    } else if (['click here', 'read more', 'more', 'link'].includes(text.toLowerCase())) {
      issues.push({
        type: 'link-purpose',
        element: link.outerHTML,
        description: `Link #${index + 1} has generic text: "${text}"`,
        severity: 'Medium'
      });
    }
  });

  // Check 5: Page language
  const html = document.documentElement;
  if (!html.hasAttribute('lang') || html.getAttribute('lang').trim() === '') {
    issues.push({
      type: 'page-language',
      element: '<html>',
      description: 'Page is missing lang attribute',
      severity: 'Medium'
    });
  }

  // Check 6: Unique IDs
  const ids = {};
  document.querySelectorAll('[id]').forEach(el => {
    const id = el.id;
    if (ids[id]) {
      issues.push({
        type: 'unique-ids',
        element: el.outerHTML,
        description: `Duplicate ID: "${id}"`,
        severity: 'High'
      });
    } else {
      ids[id] = el;
    }
  });

  return issues;
}

// Main analysis function
async function runAnalysis() {
  try {
    console.log('Starting analysis...');
    
    // Get current tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    currentTab = tab;
    console.log('Got tab:', tab.url);

    // Execute the check script
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: runAllChecks
    });

    console.log('Script executed, results:', results);

    const issues = results[0]?.result || [];
    
    // Process results
    analysisResults = guidelines.map(guideline => {
      const guidelineIssues = issues.filter(issue => issue.type === guideline.id);
      return {
        ...guideline,
        status: guidelineIssues.length === 0 ? 'passed' : 'failed',
        issues: guidelineIssues
      };
    });

    console.log('Analysis results:', analysisResults);
    displayResults();

  } catch (error) {
    console.error('Analysis failed:', error);
    showError(error.message);
  }
}

function displayResults() {
  console.log('Displaying results...');
  
  // Hide loading, show results
  const loadingDiv = document.getElementById('loadingDiv');
  const resultsTable = document.getElementById('resultsTable');
  
  if (loadingDiv) loadingDiv.style.display = 'none';
  if (resultsTable) resultsTable.style.display = 'block';

  // Update counts
  const passedCount = analysisResults.filter(r => r.status === 'passed').length;
  const failedCount = analysisResults.filter(r => r.status === 'failed').length;

  const passedEl = document.getElementById('passedCount');
  const failedEl = document.getElementById('failedCount');
  const totalEl = document.getElementById('totalCount');
  
  if (passedEl) passedEl.textContent = passedCount;
  if (failedEl) failedEl.textContent = failedCount;
  if (totalEl) totalEl.textContent = analysisResults.length;

  // Render table
  renderTable(analysisResults);
}

function renderTable(results) {
  const tbody = document.getElementById('resultsBody');
  if (!tbody) {
    console.error('Results body not found');
    return;
  }

  tbody.innerHTML = '';

  results.forEach(result => {
    const row = document.createElement('tr');
    
    const statusIcon = result.status === 'passed' ? '✅' : '❌';
    const statusClass = result.status === 'passed' ? 'status-pass' : 'status-fail';
    const statusText = result.status === 'passed' ? 'PASSED' : 'FAILED';

    const issuesHtml = result.issues.length === 0 
      ? '<div class="element-info no-issues">✓ No issues found</div>'
      : result.issues.map((issue, index) => 
          `<div class="element-info">
             <strong>Issue ${index + 1}:</strong> ${escapeHtml(issue.description)}
             <button class="highlight-btn" data-xpath="${issue.xpath}">Highlight</button>          
           </div>`
        ).join('');

    row.innerHTML = `
      <td>
        <strong>${result.name}</strong>
        <span class="guideline-code">WCAG ${result.code}</span>
        <div style="font-size: 0.8rem; color: #666; margin-top: 4px;">
          Priority: ${result.priority}
        </div>
      </td>
      <td>
        <span class="${statusClass}">
          <span class="status-icon">${statusIcon}</span>
          ${statusText}
        </span>
      </td>
      <td>${issuesHtml}</td>
      <td>
  ${result.status === 'failed' ? `
    <div class="solution">
      <h4>${result.solution.title}</h4>
      <ul>
        ${result.solution.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}
      </ul>
    </div>
  ` : '<div class="solution">✓ No fix needed</div>'}
</td>

      <td>
    <a href="https://www.w3.org/WAI/WCAG21/Understanding/${result.code}.html" target="_blank">
      ${result.code}
    </a>
  </td>
    `;
    
    tbody.appendChild(row);
  });
}
// Attach highlight events
document.querySelectorAll('.highlight-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const xpath = btn.dataset.xpath;
    highlightElement(xpath);
  });
});


function applyFilter(filter) {
  let filteredResults;
  
  if (filter === 'all') {
    filteredResults = analysisResults;
  } else if (filter === 'failed') {
    filteredResults = analysisResults.filter(r => r.status === 'failed');
  } else {
    filteredResults = analysisResults.filter(r => r.status === filter);
  }

  renderTable(filteredResults);
  
  // Update filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.filter === filter) {
      btn.classList.add('active');
    }
  });
}

function highlightElement(xpath) {
  if (!currentTab) return;

  chrome.scripting.executeScript({
    target: { tabId: currentTab.id },
    func: (xp) => {
      const el = document.evaluate(
        xp, document, null,
        XPathResult.FIRST_ORDERED_NODE_TYPE, null
      ).singleNodeValue;

      if (el) {
        el.style.outline = '3px solid #e74c3c';
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // remove after 3s
        setTimeout(() => {
          el.style.outline = '';
        }, 3000);
      } else {
        console.warn('Element not found for XPath:', xp);
      }
    },
    args: [xpath]
  });
}


function exportReport() {
  if (!analysisResults.length) {
    alert('No analysis results to export');
    return;
  }

  const reportData = {
    timestamp: new Date().toISOString(),
    url: currentTab?.url || 'unknown',
    title: currentTab?.title || 'unknown',
    summary: {
      total: analysisResults.length,
      passed: analysisResults.filter(r => r.status === 'passed').length,
      failed: analysisResults.filter(r => r.status === 'failed').length
    },
    results: analysisResults
  };

  const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `accessibility-report-${new Date().getTime()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function showError(message) {
  const loadingDiv = document.getElementById('loadingDiv');
  if (loadingDiv) {
    loadingDiv.innerHTML = `
      <div style="color: #e74c3c; padding: 20px; text-align: center;">
        <h3>⚠️ Analysis Error</h3>
        <p>${escapeHtml(message)}</p>
        <button id="retryBtn" style="margin-top: 10px; padding: 10px 20px; background: #3498db; color: white; border: none; border-radius: 5px; cursor: pointer;">Retry</button>
      </div>
    `;
  }
  const retryBtn = document.getElementById('retryBtn');
  if (retryBtn) {
    retryBtn.addEventListener('click', runAnalysis);
}

}

function escapeHtml(text) {
  if (typeof text !== 'string') return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, setting up event listeners...');
  
  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter);
    });
  });

  // Export button
  const exportBtn = document.getElementById('exportBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', exportReport);
  }

  // Start analysis
  setTimeout(() => {
    console.log('Starting analysis after delay...');
    runAnalysis();
  }, 500);
});

// Expose functions globally
window.highlightElement = highlightElement;
window.runAnalysis = runAnalysis;
window.applyFilter = applyFilter;