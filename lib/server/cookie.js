// The browser never needs the session, so scripts can't read it.
export const authCookie = {
  name: "mv-admin",
  path: "/",
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};
