# CineSeek

A modern movie discovery application which allows users to browse movies from [MoviesDatabaseApi](https://rapidapi.com/SAdrian/api/moviesdatabase). The project focuses on creating a responsive, well-structured web application with proper API integration and TypeScript typing.

## Tech Stack
- Next.js
- TypeScript
- Tailwind CSS

## API Overview

The API contains data for about 9 million movies and series and over 11 million actors. New movies are added weekly and episodes daily. The API supports filtering and multiple search methods.

## API Version
Version 1

## Available Endpoints

- `/titles` - Returns multiple titles
- `/titles/series/{id}` - Returns all episode references for a series
- `/titles/seasons/{id}` - Returns number of seasons for the series
- `/titles/search/keyword/{keyword}` - Searches titles by keyword
- `/actors` - Returns actors
- `/actors/{id}` - Returns detailed actor information
- `/title/utils/titleType` - Returns available title types
- `/title/utils/genres` - Returns available genres

## Request and Response Format 
- Request
**GET** `/titles`
- Response
```json
{
  "page": 1,
  "next": "/titles?page=2",
  "entries": 10,
  "results": []
}
```

## Authentication

The project requires an API key from RapidAPI. When making requests, include the following headers:
```javascript
headers: {
  'X-RapidAPI-Key': 'your-api-key-here',
  'X-RapidAPI-Host': 'moviesdatabase.p.rapidapi.com'
}
```

**Note**: Store your API key in environment variables (`.env.local`) and include it in your gitignore file.

## Error Handling

Common errors include:

- **404 (Not Found)**: The requested endpoint doesn't exist
- **500 (Internal Server Error)**: A server error occurred
- **400 (Bad Request)**: The request contains incorrectly formatted query parameters
- **429 (Too Many Requests)**: Rate limit exceeded.

You can handle errors by using a try-catch block to implement user-friendly error messages.

## Usage Limits and Best Practices

Most free APIs have a limit to the number of requests you can make at a point in time. To prevent frequent API calls, observe the following practices:

- Use pagination to minimize payload sizes and improve performance
- Request only necessary fields
- Use debouncing to prevent frequent API calls
- Cache response when appropriate.