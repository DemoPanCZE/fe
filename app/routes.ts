import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("games", "routes/games.tsx"),
  route("games/:id", "routes/games.$id.tsx"),
  route("login", "routes/login.tsx"),
  route("register", "routes/register.tsx"),
  route("users/:id", "routes/users.$id.tsx"),
] satisfies RouteConfig;
