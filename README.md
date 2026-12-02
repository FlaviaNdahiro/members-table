# Abanyamuryango

## Kigali Cooperative Members Directory

Abanyamuryango is a responsive React application that displays a cooperative members directory using data fetched from the [DummyJSON Users API](https://dummyjson.com/users).

The application allows users to browse, search, filter, sort, and navigate through members using server-side pagination.

## Features

- **Server-side pagination:** Browse members across multiple pages.
- **Page size selection:** Display 10, 20, or 50 members per page.
- **Sortable columns:** Sort members by name and age.
- **Debounced search:** Search members without sending a request for every keystroke.
- **Gender filter:** Filter members by male or female.
- **URL synchronization:** Table settings are reflected in the URL and can be shared.
- **React Query:** Manage server data, caching, loading, and background updates.
- **Prefetching:** Load the next page in advance for smoother navigation.
- **Loading states:** Display skeleton rows while the initial data loads.
- **Error handling:** Show an error message with a retry option.
- **Empty state:** Display a helpful message when no members match the search.
- **Responsive design:** Support smaller screens with a horizontally scrollable table.

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- Axios
- TanStack React Query
- DummyJSON API

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/FlaviaNdahiro/members-table.git
```

### 2. Open the project folder

```bash
cd members-table
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## API Information

This project uses the DummyJSON Users API:

- Users: https://dummyjson.com/users
- Search: https://dummyjson.com/users/search
- Filter: https://dummyjson.com/users/filter

**Note:** The DummyJSON API does not support combining search and gender filtering in the same request. Therefore, changing the gender filter clears the search input.

## Responsive Design

The directory contains seven columns, which cannot comfortably fit on smaller screens.

To keep all member information accessible, the table uses horizontal scrolling on mobile devices. The search and gender controls and pagination also adjust to smaller screen sizes.

## Author

- Flavia Ndahiro
- [Add second team member's name, if applicable]

## License

This project was developed for educational purposes as part of the Advanced Frontend Web Development training.
