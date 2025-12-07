import { MoviesProps } from "@/interfaces";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse
) {
  if (request.method === "POST") {
    try {
      const { year, page = 1, genre } = request.body;
      const date = new Date();
      
      // Build the URL with proper genre parameter
      let url = `https://moviesdatabase.p.rapidapi.com/titles?year=${
        year || date.getFullYear()
      }&sort=year.decr&limit=12&page=${page}`;
      
      if (genre) {
        url += `&genre=${genre}`;
      }

      const resp = await fetch(url, {
        headers: {
          "x-rapidapi-host": "moviesdatabase.p.rapidapi.com",
          "x-rapidapi-key": `${process.env.MOVIE_API_KEY}`,
        },
      });

      if (!resp.ok) {
        throw new Error(`Failed to fetch movies: ${resp.status} ${resp.statusText}`);
      }

      const moviesResponse = await resp.json();
      const movies: MoviesProps[] = moviesResponse.results;

      return response.status(200).json({
        movies,
      });
    } catch (error) {
      console.error("Error fetching movies:", error);
      return response.status(500).json({
        error: "Failed to fetch movies",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  } else {
    response.setHeader("Allow", ["POST"]);
    response.status(405).end(`Method ${request.method} Not Allowed`);
  }
}