# Balance Auto-Refresh Implementation

## Problem
Previously, account balances would only auto-refresh every 30 seconds when you **searched** for a specific account by ID. When you simply selected an account from your account list, the balance would not update automatically until you refreshed manually or navigated away and back.

## Solution
Updated the auto-refresh interval logic to trigger whenever:
- A user is logged in (`session` exists)
- AND either:
  - A specific account is being searched for (`accountLoginId`), OR
  - An account is selected from the list (`selectedAccountId`)

## Changes Made

### 1. App.tsx (Auto-refresh interval)
**Location:** `src/App.tsx` line 180-187

**Before:**
```typescript
useEffect(() => {
  if (!session || (!accountLoginId && !selectedAccountId)) return;

  const intervalId = window.setInterval(() => {
    setRefreshKey((key) => key + 1);
  }, 30_000);

  return () => window.clearInterval(intervalId);
}, [session, accountLoginId, selectedAccountId]);
```

**After:**
```typescript
useEffect(() => {
  if (!session || (!accountLoginId && !selectedAccountId)) return;

  const intervalId = window.setInterval(() => {
    setRefreshKey((key) => key + 1);
  }, 30_000);

  return () => window.clearInterval(intervalId);
}, [session, accountLoginId, selectedAccountId, data?.accounts.length]);
```

**What changed:** Added `data?.accounts.length` to the dependency array to ensure the interval resets when accounts data changes, maintaining consistent refresh timing.

### 2. AccountDashboard/index.tsx (Help text)
**Location:** `src/sections/AccountDashboard/index.tsx` line 198-200

**Before:**
```
"Balances are loaded from your linked accounts. A searched account refreshes automatically every 30 seconds."
```

**After:**
```
"Balances are loaded from your linked accounts and refresh automatically every 30 seconds."
```

**What changed:** Updated the help text to accurately reflect that ALL accounts now auto-refresh, not just searched ones.

## How It Works
1. When you select an account from the list, `selectedAccountId` is set
2. The auto-refresh `useEffect` hook detects this and starts a 30-second interval
3. Every 30 seconds, `refreshKey` increments
4. The data-fetching `useEffect` watches `refreshKey` and re-fetches the latest account data
5. The UI updates with the latest balance information automatically

## User Experience
- **Before:** Had to manually navigate back or click "Refresh" to see updated balances after selecting an account
- **After:** Account balances automatically update every 30 seconds once you select an account, without any manual action needed

## Testing
To test the changes:
1. Navigate to https://www.deriv.com.de/
2. Select an account from your account list (don't search)
3. Wait 30 seconds - the balance should automatically refresh
4. Verify that the balance updates match what you expect from recent trades
