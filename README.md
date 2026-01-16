# To-Do List (A → B → C)

This To-Do project is designed to demonstrate how I structure front-end features around state-driven rendering and gradually extend functionality without breaking existing logic.

The application is developed through three iterations (A/B/C), focusing on clear separation between data state and UI rendering. Each version introduces new requirements—core CRUD operations, persistence with localStorage, and filtered views—while keeping the data model as a single source of truth.

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- localStorage (persistence)
- Git (feature-branch workflow)

## Project Structure

- `index.html` — UI layout
- `style.css` — styling
- `app.js` — state, rendering, events, and storage logic

## Version Roadmap

### Version A — Core State and Rendering Logic

The A version focuses on establishing a clear and reliable foundation for the application.  
Instead of prioritizing feature completeness, this iteration emphasizes managing application state and rendering the UI consistently from that state.

All todo items are stored in a single in-memory state, and every user interaction—adding, toggling, or deleting a todo—updates the state first and then triggers a full re-render of the list. This approach avoids direct DOM manipulation scattered across event handlers and ensures that the UI is always a direct reflection of the current data state.

By deliberately keeping the A version simple and free of persistence or advanced UI features, this iteration validates the core data flow and rendering pipeline, making subsequent feature extensions predictable and safe.

### Version B — Persistence with localStorage

The B version introduces persistence while intentionally preserving the data flow established in Version A.  
Instead of coupling persistence logic directly to UI updates, this iteration focuses on extending the application by adding a storage layer without altering the core state-driven rendering model.

The todo list is loaded from localStorage during initialization and saved back after each state change. Importantly, persistence is treated as an implementation detail: all user interactions still update the in-memory state first, followed by a re-render of the UI. This ensures that storage does not become a second source of truth.

By isolating persistence logic from rendering and interaction handling, Version B demonstrates how additional requirements can be integrated without compromising the clarity or maintainability of the original architecture.

### Version C — Filtered Views and Derived State

The C version adds filtered views (All / Active / Completed) while deliberately keeping the underlying data model unchanged.  
Rather than modifying the todo list directly, this iteration introduces a separate filter state and derives the visible list from the original data.

Filtering is implemented as a view-level concern: the core `todos` state remains the single source of truth, and the filtered result is calculated at render time. This approach avoids duplicating state, prevents inconsistencies between views, and ensures that user actions always operate on the same data model regardless of the current filter.

By treating filtering as derived state instead of persisted data, Version C demonstrates how UI complexity can be increased without adding unnecessary coupling or compromising data integrity.

## Notes

- The A/B/C iterations are intentionally designed to highlight architectural decision-making and incremental delivery.
- Code will be pushed from the local project machine after repository initialization.
