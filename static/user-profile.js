(() => {
  const storageKey = "userIdentity";
  let identity;

  try {
    identity = JSON.parse(sessionStorage.getItem(storageKey) || "null");
  } catch {
    identity = null;
  }

  if (
    identity &&
    (
    typeof identity.name !== "string" ||
    typeof identity.email !== "string" ||
    typeof identity.initials !== "string"
    )
  ) {
    identity = null;
  }

  if (identity) {
    document
      .querySelectorAll("[data-testid='sidebar-text-display-name'], [data-testid='profile-text-name']")
      .forEach((element) => {
        element.textContent = identity.name;
      });

    document
      .querySelectorAll("[data-testid='sidebar-text-contact'], [data-testid='profile-text-email']")
      .forEach((element) => {
        element.textContent = identity.email;
      });

    document
      .querySelectorAll("[data-testid='mobile-profile-initials']")
      .forEach((element) => {
        element.textContent = identity.initials;
      });
  }

  document
    .querySelectorAll("[data-testid='profile-btn-back'], [data-testid='profile-btn-back-mobile']")
    .forEach((button) => {
      button.addEventListener("click", () => {
        window.location.assign("/homepage/index.html");
      });
    });

  document
    .querySelectorAll("[data-testid='sidebar-banner-btn-close'], [data-testid='profile-banner-btn-close']")
    .forEach((button) => {
      button.addEventListener("click", () => {
        button.closest("[data-testid*='banner']")?.remove();
      });
    });

  document
    .querySelectorAll(
      "[data-testid='dashboard-btn-deposit'], [data-testid='dashboard-btn-transfer'], [data-testid='dashboard-btn-add-more-accounts'], [data-testid^='dashboard-card-account-']",
    )
    .forEach((button) => {
      button.addEventListener("click", () => {
        window.location.assign("/portfolio/index.html");
      });
    });
})();
