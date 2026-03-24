# Tanuj Ahuja Campaign Site

This is a lightweight static campaign website built for deployment on Vercel.

## Files

- `index.html`: page structure and campaign copy
- `styles.css`: responsive styling, motion, and layout
- `script.js`: reveal animations, stat count-up, share button, portrait fallback
- `vercel.json`: static Vercel config
- `assets/favicon.svg`: site icon
- `assets/social-card.svg`: social preview image

## Local Preview

Run a simple local server from this directory:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

## Vercel Deployment

1. Import this folder into Vercel as a new project.
2. Use the default static deployment settings.
3. No build command is required.
4. No output directory is required.

## Content Notes

- The page uses official UMass Amherst sources for the quantifiable claims.
- The current public UMass elections page available online is for the **2025** GSG election timeline, with voting listed from **March 28, 2025 at 9:00 AM** through **March 31, 2025 at 4:00 PM**. Update any date-specific CTA copy after the current election page is published.
- To replace the monogram fallback with a real portrait, add the image file at `assets/tanuj-photo.jpg`.

## Source Links

- GSG homepage: https://www.umass.edu/graduate-government/
- GSG governing documents: https://www.umass.edu/graduate-government/governing-documents
- Graduate student fees at a glance: https://www.umass.edu/graduate/funding/graduate-student-fees-glance
- Graduate tuition and fees: https://www.umass.edu/bursar/tuition/graduate-tuition
- Graduate costs: https://www.umass.edu/financialaid/graduate/graduate-costs
