// Authentication middleware
export default function requireLogin(request, response, next) {
  if (request.isAuthenticated && request.isAuthenticated()) {
    return next();
  }
  return response.status(401).json({
    success: false,
    message: "Authentication required"
  });
}