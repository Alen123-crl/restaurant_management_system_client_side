# API Services

This folder contains all API integration logic for the frontend application.

## Structure

- `serverURL.js` - Base URL and endpoint configurations
- `commonApi.js` - Common HTTP request utilities (GET, POST, PUT, DELETE)
- `allApi.js` - All API endpoint functions organized by feature

## Usage

### Menu API Example

```javascript
import { menuApi } from '../services/allApi'

// Fetch all menu items
const menuData = await menuApi.getAllMenu()

// Expected response format:
// [
//   {
//     category: "MAKI",
//     items: [
//       {
//         id: 1,
//         name: "SPICY TUNA MAKI",
//         price: "$5",
//         description: "Fresh tuna with spicy mayo and cucumber",
//         image: "https://example.com/image.jpg" // optional
//       }
//     ]
//   }
// ]
```

### Configuration

Set the API base URL in your `.env.local` file:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

If not set, it defaults to `http://localhost:5000/api`

## Backend API Requirements

The menu page expects the following endpoint:

**GET /api/menu**

Response format:
```json
[
  {
    "category": "CATEGORY_NAME",
    "items": [
      {
        "id": 1,
        "name": "Item Name",
        "price": "$10",
        "description": "Item description",
        "image": "https://example.com/image.jpg"
      }
    ]
  }
]
```

The contact page expects the following endpoints:

**GET /api/contact/hours**

Response format:
```json
[
  {
    "day": "Monday",
    "hours": "16:00 - 22:30"
  },
  {
    "day": "Saturday",
    "hours": "16:00 - 22:30"
  }
]
```

**GET /api/contact/info**

Response format:
```json
{
  "address": "23 Glenfield Avenue, Paisley PA2 8DQ",
  "phone": "+82 3334 1020(0)",
  "email": "email@example.com",
  "mapImage": "https://example.com/map.jpg",
  "socialLinks": {
    "instagram": "https://instagram.com/...",
    "facebook": "https://facebook.com/...",
    "twitter": "https://twitter.com/..."
  }
}
```

## Error Handling

All API calls include error handling with fallback to mock data. Check browser console for API errors during development.
