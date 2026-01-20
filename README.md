# Art Institute of Chicago – Artwork Table

This project is a React + TypeScript application that displays artwork data from the Art Institute of Chicago API using a PrimeReact DataTable with server-side pagination and persistent row selection.

The application is built as part of a React Internship assignment and strictly follows all provided technical and performance constraints.

---

🔗 Live Demo

👉 Deployed URL:  
https://696fbfb191cc6919ede266b3--dainty-empanada-4c4a17.netlify.app/

👉 GitHub Repository:  
https://github.com/omsurve3/art-institute-artworks

---

## 🛠 Tech Stack

- React
- TypeScript
- Vite
- PrimeReact (DataTable)
- Art Institute of Chicago Public API

---

 📡 API Used

https://api.artic.edu/api/v1/artworks?page={page}


- Data is fetched **page-by-page**
- No prefetching of future pages
- No bulk data loading

---

 ✨ Features

 1️⃣ Server-Side Pagination
- Uses PrimeReact DataTable in `lazy` mode
- Fetches data **only for the active page**
- New API request is triggered on every page change

2️⃣ Persistent Row Selection
- Row selection persists across page navigation
- Selected rows remain selected when returning to a previously visited page

 3️⃣ Memory-Safe Selection Strategy
- Only **artwork IDs** are stored globally
- No artwork objects from other pages are stored
- No prefetching or multi-page API loops

 4️⃣ Loading State
- Loading indicator shown while fetching data
- Improves user experience during pagination

---

🧠 Selection Strategy (Important)

To ensure persistent selection **without violating constraints**:

- A global `Set<number>` stores selected artwork IDs
- For each page load, selection is derived by matching current page rows against the stored IDs
- Only the current page’s data exists in memory at any time

This approach:
- Avoids prefetching
- Prevents out-of-memory issues
- Fully complies with the assignment rules


 What This Project Does NOT Do
 No prefetching of other pages
 No storing of full row objects from other pages
 No looping API calls for bulk selection
 No client-side pagination

---

🚀 Getting Started Locally

 Clone the repository
```bash
git clone https://github.com/omsurve3/art-institute-artworks.git
cd art-institute-artworks


Install dependencies
npm install

 Run the development server
npm run dev


Open:

http://localhost:5173

📦 Build for Production
npm run build