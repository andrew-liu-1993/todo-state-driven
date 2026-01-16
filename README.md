# To-Do List (A → B → C)

This project demonstrates how I design front-end features around **state-driven rendering** and extend functionality incrementally without breaking existing logic.

The application evolves through three deliberate iterations (A/B/C), each introducing new requirements while preserving a single source of truth for the data model.

---

## Quick Overview

- **Version A**: Core CRUD interactions with state-driven rendering (no persistence)
- **Version B**: Persistence via localStorage without coupling storage to UI logic
- **Version C**: Filtered views implemented as derived state (All / Active / Completed)

---

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- localStorage
- Git (feature-branch workflow)

---

## Project Structure

- `index.html` — UI layout
- `style.css` — styling
- `app.js` — state management, rendering logic, events, and persistence

---

## Version A — Core State and Rendering Logic

The A version establishes a clear and reliable foundation for the application.

Instead of prioritizing feature completeness, this iteration focuses on managing application state and rendering the UI consistently from that state. All todo items are stored in a single in-memory state, and every user interaction—adding, toggling, or deleting a todo—updates the state first and then triggers a full re-render of the list.

Data is not persisted in this version. Refreshing the page resets the list, a deliberate constraint that keeps the focus on predictable state updates and UI rendering.

---

## Version B — Persistence with localStorage

The B version introduces persistence while intentionally preserving the data flow established in Version A.

The todo list is loaded from localStorage during initialization and saved back after each state change. Persistence is treated as an implementation detail: user interactions still update the in-memory state first, followed by a re-render of the UI. This ensures that storage does not become a second source of truth.

By isolating persistence logic from rendering and interaction handling, this iteration demonstrates how additional requirements can be integrated without compromising architectural clarity.

---

## Version C — Filtered Views and Derived State

The C version adds filtered views (All / Active / Completed) while deliberately keeping the underlying data model unchanged.

Rather than modifying the todo list directly, this iteration introduces a separate filter state and derives the visible list at render time. Filtering is implemented as a view-level concern: the core `todos` state remains the single source of truth.

Treating filtered results as derived state avoids data duplication, prevents inconsistencies between views, and ensures that user actions always operate on the same data model regardless of the active filter.

---

## Notes

- The A/B/C iterations are designed to highlight architectural decision-making and incremental delivery.
- This project intentionally avoids frameworks to focus on fundamental state and rendering concepts.
- Application code will be pushed from the local project machine after repository initialization.
