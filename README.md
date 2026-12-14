<<<<<<< HEAD
# Tourism Accessibility Audit

## Project Overview

This project focuses on auditing the accessibility and performance of the Ministry of Tourism website.

**Website:** https://tourism.gov.in/

The project identifies accessibility issues, evaluates website performance, documents recommendations, and provides a basic API to manage audit issues.

## Audit Tools

- Google Lighthouse 13.5.0
- Google Chrome
- Manual Keyboard Testing
- Visual Studio Code
- Git and GitHub

## Lighthouse Audit Results

| Category | Score |
|---|---:|
| Performance | 48 |
| Accessibility | 97 |
| Best Practices | 100 |
| SEO | 100 |

## Key Findings

- Poor Largest Contentful Paint (LCP)
- High Cumulative Layout Shift (CLS)
- Large network payload
- Unused JavaScript
- Insufficient touch target size
- Missing video captions

## Keyboard Accessibility

The website passed all tested manual keyboard accessibility checks:

- Tab navigation
- Shift + Tab navigation
- Enter key
- Space key
- Escape key
- Visible focus indicators

## Project Structure

```text
tourism-accessibility-audit/
├── client/
├── server/
│   └── action.js
├── docs/
│   ├── accessibility-audit.md
│   ├── keyboard-audit.md
│   ├── architecture.md
│   └── screenshots/
├── tests/
│   └── tests/
│       └── api.test.js
├── README.md
└── .gitignore
```

## Backend API

The project uses Node.js HTTP server.

**Endpoint:**

`GET http://localhost:3000/api/issues`

Returns audit issues in JSON format.

## API Testing

Run the backend:

```bash
node server/action.js
```

Run API tests in another terminal:

```bash
node --test tests/tests/api.test.js
```

**Test Results:** 3 passed, 0 failed.

## Technologies

- HTML
- CSS
- JavaScript
- Node.js
- Git
- GitHub

## Documentation

- [Accessibility Audit](docs/accessibility-audit.md)
- [Keyboard Audit](docs/keyboard-audit.md)
- [Architecture](docs/architecture.md)

## Future Improvements

- Improve website loading performance.
- Reduce layout shifts.
- Optimize images and JavaScript.
- Improve interactive touch targets.
- Add captions to videos.
- Develop an accessibility audit dashboard.

## Author

Tourism Accessibility Audit Project 
=======
# tourism-accessibility-audit
>>>>>>> 6c48ae9a5d5a309bae833ec80963764736d16068
