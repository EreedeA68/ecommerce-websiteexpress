// Role-based access control middleware
// Usage: router.use('/route', requireRole('seller'))

// Require a specific role, but allow admin override
export function requireRole(role) {
  return function (request, response, next) {
    if (!request.isAuthenticated || !request.isAuthenticated()) {
      return response.status(401).send({ message: "Not authenticated" });
    }
    if (request.user.role === "admin" || request.user.role === role) {
      return next();
    }
    return response
      .status(403)
      .send({ message: "Forbidden: Insufficient role" });
  };
}

// For multiple allowed roles

// Require any of the listed roles, but allow admin override
export function requireAnyRole(roles) {
  return function (request, response, next) {
    if (!request.isAuthenticated || !request.isAuthenticated()) {
      return response.status(401).send({ message: "Not authenticated" });
    }
    if (request.user.role === "admin" || roles.includes(request.user.role)) {
      return next();
    }
    return response
      .status(403)
      .send({ message: "Forbidden: Insufficient role" });
  };
}

// Require seller with active subscription (admin override)
export function requireActiveSeller() {
  return function (request, response, next) {
    if (!request.isAuthenticated || !request.isAuthenticated()) {
      return response.status(401).send({ message: "Not authenticated" });
    }
    if (request.user.role === "admin") {
      return next();
    }
    if (request.user.role === "seller" && request.user.subscriptionactive) {
      return next();
    }
    return response
      .status(403)
      .send({ message: "Forbidden: Seller subscription required" });
  };
}

// Flexible permission middleware: pass a function (admin override)
export function requirePermission(checkFn, errorMsg = "Forbidden") {
  return function (request, response, next) {
    if (!request.isAuthenticated || !request.isAuthenticated()) {
      return response.status(401).send({ message: "Not authenticated" });
    }
    if (request.user.role === "admin" || checkFn(request.user)) {
      return next();
    }
    return response.status(403).send({ message: errorMsg });
  };
}
