const BASE_URL = process.env.EXPO_PUBLIC_GOOGLE_BOOKS_BASE_URL;
const API_KEY = process.env.EXPO_PUBLIC_GOOGLE_BOOKS_API_KEY;

export async function searchBooks(query: string) {
  if (!query.trim()) return [];

  const res = await fetch(
    `${BASE_URL}/volumes?q=${encodeURIComponent(query)}&maxResults=20&key=${API_KEY}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch books");
  }

  const data = await res.json();
  return data.items || [];
}

export async function getBookById(id: string) {
  const res = await fetch(`${BASE_URL}/volumes/${id}?key=${API_KEY}`);

  if (!res.ok) {
    throw new Error("Failed to fetch book");
  }

  return res.json();
}