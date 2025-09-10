// Dynamic product loading for homepage
document.addEventListener("DOMContentLoaded", function () {
  // Show floating Add Product button for sellers only
  fetch("/api/user/me")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && data.user && data.user.role === "seller") {
        document.getElementById("addProductBtn").style.display = "block";
      }
    });

  // Show modal on button click
  const addProductBtn = document.getElementById("addProductBtn");
  if (addProductBtn) {
    addProductBtn.addEventListener("click", function () {
      const modal = new bootstrap.Modal(
        document.getElementById("addProductModal")
      );
      modal.show();
    });
  }

  // Handle product form submission
  const addProductForm = document.getElementById("addProductForm");
  if (addProductForm) {
    addProductForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const errorDiv = document.getElementById("addProductError");
      errorDiv.classList.add("d-none");
      errorDiv.textContent = "";
      const name = document.getElementById("productName").value.trim();
      const title = document.getElementById("productTitle").value.trim();
      const description = document
        .getElementById("productDescription")
        .value.trim();
      const price = document.getElementById("productPrice").value;
      const category = document.getElementById("productCategory").value.trim();
      const subcategory = document
        .getElementById("productSubcategory")
        .value.trim();
      const city = document.getElementById("locationCity").value.trim();
      const region = document.getElementById("locationRegion").value.trim();
      const address = document.getElementById("locationAddress").value.trim();
      const phone = document.getElementById("contactPhone").value.trim();
      const preferredContact =
        document.getElementById("contactPreferred").value;
      // Generate unique slug: name + short random string
      function randomString(len = 6) {
        return Math.random()
          .toString(36)
          .substring(2, 2 + len);
      }
      const slug =
        name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") +
        "-" +
        randomString(6);
      const formData = new FormData();
      formData.append("name", name);
      formData.append("title", title);
      formData.append("slug", slug);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subcategory", subcategory);
      formData.append("location.city", city);
      formData.append("location.region", region);
      formData.append("location.address", address);
      formData.append("contactInfo.phone", phone);
      formData.append("contactInfo.preferredContact", preferredContact);
      formData.append("stock", 1);
      const images = document.getElementById("productImages").files;
      for (let i = 0; i < images.length; i++) {
        formData.append("images", images[i]);
      }
      try {
        const res = await fetch("/api/products", {
          method: "POST",
          body: formData,
          credentials: "include",
        });
        const data = await res.json();
        if (res.ok && data._id) {
          // Success: close modal, reload products
          bootstrap.Modal.getInstance(
            document.getElementById("addProductModal")
          ).hide();
          fetchProducts();
        } else {
          errorDiv.textContent =
            data.error || data.message || "Failed to add product.";
          errorDiv.classList.remove("d-none");
        }
      } catch (err) {
        errorDiv.textContent = "Network error. Please try again.";
        errorDiv.classList.remove("d-none");
      }
    });
  }
  // Navbar user state logic
  updateNavbarUserState();
  // Logout button event
  document.addEventListener("click", function (e) {
    if (e.target && e.target.id === "logoutBtn") {
      e.preventDefault();
      logoutUser();
    }
  });
  // Fetch user state and update navbar
  function updateNavbarUserState() {
    fetch("/api/user/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const userDropdown = document.getElementById("userDropdown");
        const loginNav = document.getElementById("loginNav");
        const registerNav = document.getElementById("registerNav");
        if (data && data.user) {
          // User is logged in
          document.getElementById("navbarUsername").textContent =
            data.user.username || data.user.nickname || "User";
          userDropdown.classList.remove("d-none");
          if (loginNav) loginNav.classList.add("d-none");
          if (registerNav) registerNav.classList.add("d-none");
        } else {
          // Not logged in
          if (userDropdown) userDropdown.classList.add("d-none");
          if (loginNav) loginNav.classList.remove("d-none");
          if (registerNav) registerNav.classList.remove("d-none");
        }
      })
      .catch(() => {
        // On error, show as not logged in
        const userDropdown = document.getElementById("userDropdown");
        const loginNav = document.getElementById("loginNav");
        const registerNav = document.getElementById("registerNav");
        if (userDropdown) userDropdown.classList.add("d-none");
        if (loginNav) loginNav.classList.remove("d-none");
        if (registerNav) registerNav.classList.remove("d-none");
      });
  }

  // Logout user
  function logoutUser() {
    fetch("/api/user/auth/logout").then(() => {
      window.location.href = "/index.html";
    });
  }
  // Homepage: load products
  if (document.getElementById("productsGrid")) {
    fetchProducts();
  }
  // Login page: handle login
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
      const errorDiv = document.getElementById("loginError");
      errorDiv.classList.add("d-none");
      errorDiv.textContent = "";
      try {
        const res = await fetch("/api/user/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          window.location.href = "/index.html";
        } else {
          errorDiv.textContent = data.message || "Login failed.";
          errorDiv.classList.remove("d-none");
        }
      } catch (err) {
        errorDiv.textContent = "Network error. Please try again.";
        errorDiv.classList.remove("d-none");
      }
    });
  }
  // Register page: handle registration
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const nickname = document.getElementById("nickname").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;
      const errorDiv = document.getElementById("registerError");
      errorDiv.classList.add("d-none");
      errorDiv.textContent = "";
      if (password !== confirmPassword) {
        errorDiv.textContent = "Passwords do not match.";
        errorDiv.classList.remove("d-none");
        return;
      }
      try {
        const res = await fetch("/api/user/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, nickname, email, password }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          window.location.href = "/login.html";
        } else {
          errorDiv.textContent =
            data.error || data.message || "Registration failed.";
          errorDiv.classList.remove("d-none");
        }
      } catch (err) {
        errorDiv.textContent = "Network error. Please try again.";
        errorDiv.classList.remove("d-none");
      }
    });
  }

  // Profile page: load and update user info
  if (window.location.pathname.endsWith("/profile.html")) {
    const profileForm = document.getElementById("profile-form");
    const profileMessage = document.getElementById("profile-message");
    const profileImage = document.getElementById("profile-image");
    // Load user info
    fetch("/api/user/me", { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.user) {
          document.getElementById("name").value =
            data.user.nickname || data.user.username || "";
          document.getElementById("email").value = data.user.email || "";
          document.getElementById("role").value = data.user.role || "";
          if (data.user.profileImage) {
            profileImage.src = data.user.profileImage;
          }
        } else {
          window.location.href = "/login.html";
        }
      });
    // Handle profile update
    profileForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      profileMessage.textContent = "";
      const formData = new FormData();
      formData.append("nickname", document.getElementById("name").value.trim());
      const imageInput = document.getElementById("profileImageInput");
      if (imageInput.files && imageInput.files[0]) {
        formData.append("profileImage", imageInput.files[0]);
      }
      try {
        const res = await fetch("/api/user/me", {
          method: "PATCH",
          body: formData,
          credentials: "include",
        });
        const data = await res.json();
        if (res.ok && data.user) {
          profileMessage.textContent = "Profile updated successfully.";
          profileMessage.className = "alert alert-success";
          if (data.user.profileImage) {
            profileImage.src = data.user.profileImage + "?t=" + Date.now();
          }
        } else {
          profileMessage.textContent =
            data.error || data.message || "Update failed.";
          profileMessage.className = "alert alert-danger";
        }
      } catch (err) {
        profileMessage.textContent = "Network error. Please try again.";
        profileMessage.className = "alert alert-danger";
      }
    });
  }
});

function fetchProducts() {
  fetch("/api/products")
    .then((res) => res.json())
    .then((data) => {
      if (Array.isArray(data)) {
        renderProducts(data);
      } else {
        renderProducts([]);
      }
    })
    .catch(() => {
      renderProducts([]);
    });
}

function renderProducts(products) {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  grid.innerHTML = "";
  if (products.length === 0) {
    grid.innerHTML =
      '<div class="col-12 text-center text-muted">No products found.</div>';
    return;
  }
  products.forEach((product) => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-4 col-lg-3";
    const slug = product.slug || "";
    const sellerImg =
      product.user && product.user.profileImage
        ? product.user.profileImage
        : "/img/default-profile.png";
    const sellerName =
      product.user && product.user.username ? product.user.username : "Seller";
    col.innerHTML = `
      <a href="product-detail.html?slug=${encodeURIComponent(
        slug
      )}" class="text-decoration-none text-dark">
        <div class="card h-100 shadow-sm">
          <img src="${
            (product.images && product.images[0]?.url) || "/img/placeholder.png"
          }" class="card-img-top" alt="Product Image" style="object-fit:cover; height:180px;">
          <div class="card-body d-flex flex-column">
            <div class="d-flex align-items-center mb-2">
              <img src="${sellerImg}" alt="Seller" class="rounded-circle me-2" width="32" height="32" style="object-fit:cover;">
              <span class="small text-muted">${sellerName}</span>
            </div>
            <h5 class="card-title mb-1">${
              product.name || product.title || "Untitled"
            }</h5>
            <p class="card-text text-truncate">${product.description || ""}</p>
            <div class="mt-auto">
              <span class="fw-bold text-primary">₦${
                product.price || "N/A"
              }</span>
            </div>
          </div>
        </div>
      </a>
    `;
    grid.appendChild(col);
  });
}
