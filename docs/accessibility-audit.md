# Accessibility and Performance Audit Report

## Ministry of Tourism

Website: https://www.tourism.gov.in/

### 1. Audit Overview

- **Tool:** Google Lighthouse 13.5.0
- **Browser:** Google Chrome
- **Audit Type:** Desktop

### 2. Lighthouse Scores

| Category | Score |
|---|---:|
| Performance | 48 |
| Accessibility | 97 |
| Best Practices | 100 |
| SEO | 100 |

### 3. Identified Issues

#### Issue 1: Poor Largest Contentful Paint (LCP)

- **Evidence:** LCP is 6.1 seconds.
- **Severity:** High
- **Recommendation:** Optimize large images, improve server response time and preload critical resources.

#### Issue 2: Layout Shift

- **Evidence:** CLS is 0.576.
- **Severity:** High
- **Recommendation:** Set image dimensions and reserve space for dynamic content.

#### Issue 3: Large Network Payload

- **Evidence:** Total network size is 7,499 KiB.
- **Severity:** Medium
- **Recommendation:** Compress images, remove unnecessary assets and use modern image formats.

#### Issue 4: Unused JavaScript

- **Evidence:** Estimated savings of 469 KiB.
- **Severity:** Medium
- **Recommendation:** Remove unused JavaScript and use code splitting.

#### Issue 5: Insufficient Touch Target Size

- **Evidence:** Lighthouse identifies small or closely spaced carousel elements.
- **Severity:** Medium
- **Recommendation:** Increase interactive target sizes and spacing.

#### Issue 6: Missing Video Captions

- **Evidence:** Video element does not contain a captions track.
- **Severity:** Medium
- **Recommendation:** Provide accurate captions using the HTML track element.

### 4. Conclusion

The website has good accessibility, SEO and best-practice scores overall. However, performance requires improvement, particularly LCP and CLS. Touch target sizing and video captions also need attention.