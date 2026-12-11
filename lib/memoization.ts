import { cache } from "react";

export const getUser = cache(async (id: number) => {
  console.log("DATABASE QUERY", id);

  return {
    id,
    name: "John Doe",
  };
});
