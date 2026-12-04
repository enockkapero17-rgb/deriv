(() => {
  const storageKey = "userIdentity";
  const selectedAccountStorageKey = "selectedTradingAccount";
  let identity;
  let selectedAccount;

  try {
    identity = JSON.parse(sessionStorage.getItem(storageKey) || "null");
  } catch {
    identity = null;
  }

  try {
    const storedAccount = JSON.parse(
      sessionStorage.getItem(selectedAccountStorageKey) || "null",
    );
    if (
      storedAccount &&
      typeof storedAccount.loginid === "string" &&
      Number.isInteger(storedAccount.balance_cents) &&
      typeof storedAccount.currency === "string"
    ) {
      selectedAccount = storedAccount;
    }
  } catch {
    selectedAccount = null;
  }

  const updateBalanceDisplay = () => {
    if (!selectedAccount) return;

    const balance = `${new Intl.NumberFormat(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(selectedAccount.balance_cents / 100)} ${selectedAccount.currency}`;

    const portfolioBalance = document.querySelector(
      "[data-testid='portfolio-text-selected-account-balance']",
    );
    if (portfolioBalance) {
      portfolioBalance.textContent = balance;
      portfolioBalance.dataset.visibleValue = balance;
    }

    const portfolioLabel = document.querySelector(
      "[data-testid='portfolio-selected-account-label']",
    );
    if (portfolioLabel) {
      portfolioLabel.textContent = `Balance · ${selectedAccount.loginid}`;
    }

    const optionsAccountBalance = document.querySelector(
      "[data-testid='portfolio-options-account-balance']",
    );
    if (optionsAccountBalance) optionsAccountBalance.textContent = balance;

    const homeBalance = document.querySelector(
      "[data-testid='dashboard-text-total-balance']",
    );
    if (homeBalance) homeBalance.textContent = balance;

    const homeOptionsBalance = document.querySelector(
      "[data-testid='dashboard-text-balance-ROT91600073']",
    );
    if (homeOptionsBalance) homeOptionsBalance.textContent = balance;

    const updateTimeElement = document.querySelector(
      "[data-testid='dashboard-text-balance-updated']",
    );
    if (updateTimeElement) {
      updateTimeElement.textContent = "Updated just now";
    }
  };

  updateBalanceDisplay();

  if (selectedAccount) {
    setInterval(() => {
      const storedAccount = JSON.parse(
        sessionStorage.getItem(selectedAccountStorageKey) || "null",
      );
      if (
        storedAccount &&
        typeof storedAccount.loginid === "string" &&
        Number.isInteger(storedAccount.balance_cents) &&
        typeof storedAccount.currency === "string"
      ) {
        selectedAccount = storedAccount;
        updateBalanceDisplay();
      }
    }, 30000);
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

  const refreshButton = document.querySelector("[data-testid='dashboard-btn-refresh-balance']");
  if (refreshButton) {
    refreshButton.addEventListener("click", async () => {
      refreshButton.disabled = true;
      refreshButton.style.opacity = "0.5";
      
      // Show loading state
      const updateTimeElement = document.querySelector("[data-testid='dashboard-text-balance-updated']");
      if (updateTimeElement) {
        updateTimeElement.textContent = "Refreshing...";
      }

      try {
        // Try to trigger refresh via BroadcastChannel if account portal is open
        const channel = new BroadcastChannel("deriv-account-refresh");
        channel.postMessage({ type: "REFRESH_REQUESTED" });
        
        // Wait a bit for the account portal to update sessionStorage
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Read the updated balance from sessionStorage
        const storedAccount = JSON.parse(
          sessionStorage.getItem(selectedAccountStorageKey) || "null",
        );
        if (
          storedAccount &&
          typeof storedAccount.loginid === "string" &&
          Number.isInteger(storedAccount.balance_cents) &&
          typeof storedAccount.currency === "string"
        ) {
          selectedAccount = storedAccount;
          updateBalanceDisplay();
        } else {
          // If BroadcastChannel didn't work, navigate to account portal to trigger refresh
          // Store current URL to return after refresh
          sessionStorage.setItem("redirectAfterRefresh", window.location.href);
          window.location.assign("/");
        }
        
        channel.close();
      } catch (error) {
        console.error("Refresh error:", error);
        // Fallback: navigate to account portal
        sessionStorage.setItem("redirectAfterRefresh", window.location.href);
        window.location.assign("/");
      } finally {
        refreshButton.disabled = false;
        refreshButton.style.opacity = "1";
      }
    });
  }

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
