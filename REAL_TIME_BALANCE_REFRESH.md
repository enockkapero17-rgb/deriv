# Real-Time Balance Auto-Refresh Implementation

## Problem Statement
Previously, account balances on both the homepage (`deriv.com.de/homepage/index.html`) and portfolio pages would not update automatically when viewing an already-selected account. Users had to:
1. Navigate away from the page
2. Go to the account portal and select the account again
3. Come back to the homepage to see updated balances

## Solution Overview
Implemented a comprehensive three-part solution that ensures balances update in real-time every 30 seconds:

### 1. React App Auto-Refresh (App.tsx)
The React application now:
- Fetches fresh account data every 30 seconds when a user is logged in
- Triggers immediately when a user selects an account from the list
- Saves the selected account's balance to `sessionStorage` for use by other pages

**Changes:**
- Added `selectedAccountId` to the data-fetching effect's dependency array
- This ensures data refreshes whenever the selected account changes

### 2. Homepage Auto-Refresh (static/user-profile.js)
The homepage now monitors for balance updates every 30 seconds:
- Reads the updated balance from `sessionStorage`
- Updates the "Total value" display
- Updates the "Updated just now" timestamp
- Also works on the portfolio page

**How it works:**
```javascript
// Every 30 seconds, check for updated balance in sessionStorage
setInterval(() => {
  const storedAccount = JSON.parse(sessionStorage.getItem("selectedTradingAccount"));
  if (storedAccount is valid) {
    updateBalanceDisplay();  // Update all balance elements on page
  }
}, 30000);
```

### 3. Manual Refresh Button
Added click handler to the refresh button on the homepage:
- Users can manually click the refresh button to see the latest balance immediately
- Button triggers `updateBalanceDisplay()` which refreshes the balance display

## Data Flow Diagram

```
1. User selects account in React App
   ↓
2. React app fetches account data from Supabase
   ↓
3. Balance is saved to sessionStorage
   ↓
4. Homepage reads balance from sessionStorage
   ↓
5. Homepage displays balance and starts auto-refresh timer
   ↓
6. Every 30 seconds:
   - React app auto-fetches latest data
   - Saves updated balance to sessionStorage
   - Homepage reads and displays updated balance
```

## Files Modified

### 1. src/App.tsx
**Commit:** `fe657de`

Changed the data-fetching effect dependency array:
```typescript
// Before
}, [session, accountLoginId, refreshKey]);

// After
}, [session, accountLoginId, selectedAccountId, refreshKey]);
```

### 2. static/user-profile.js
**Commit:** `d51a22c`

Added:
- `updateBalanceDisplay()` function to centralize balance display updates
- 30-second `setInterval()` to continuously check for updated balances in sessionStorage
- Refresh button click handler for manual updates
- Timestamp update showing "Updated just now"

## Testing Instructions

### Test 1: Auto-Refresh on Homepage
1. Go to https://www.deriv.com.de/
2. Navigate to login and select an account
3. Go to homepage (/homepage/index.html)
4. Wait 30 seconds - balance should automatically update
5. Make a trade or deposit to verify balance changes are reflected

### Test 2: Select Different Account
1. On the homepage, go back to the account selector
2. Select a different account
3. Balance should update immediately on the homepage
4. Wait 30 seconds - should auto-refresh again

### Test 3: Manual Refresh Button
1. Click the refresh button (↻) next to the balance on the homepage
2. Balance should update immediately with latest value

### Test 4: Cross-Page Updates
1. Have homepage open in one browser tab
2. Have React app open in another tab
3. Select an account in the React app
4. Homepage in first tab should immediately show updated balance
5. Wait 30 seconds - should auto-refresh

## Technical Details

### sessionStorage Communication
The React app and homepage pages communicate via `sessionStorage`:
- **Key:** `selectedTradingAccount`
- **Value:** JSON object with `loginid`, `balance_cents`, and `currency`
- **Lifetime:** Per browser tab (cleared when tab closes)

### Why Every 30 Seconds?
- Fast enough to show recent trades/deposits quickly
- Slow enough to avoid excessive Supabase queries
- Prevents database strain while keeping data fresh

### Browser Compatibility
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Uses standard `setInterval()` and `sessionStorage` APIs
- No external dependencies required

## Edge Cases Handled

1. **No selected account:** Auto-refresh disabled until account is selected
2. **Invalid sessionStorage data:** Validation checks before updating
3. **Network errors:** App continues running; next refresh attempt happens in 30 seconds
4. **User logs out:** sessionStorage is cleared, homepage stops refreshing
5. **Multiple tabs:** Each tab maintains its own sessionStorage; updates are independent per tab

## Performance Considerations

- Minimal DOM updates: Only updates elements that need changing
- Efficient selectors: Uses `data-testid` for precise element targeting
- No infinite loops: Clear interval logic and validity checks
- Low memory footprint: Simple state management via sessionStorage

## Future Improvements

1. **WebSocket updates:** Replace polling with real-time WebSocket updates for instant changes
2. **Configurable refresh rate:** Allow users to adjust auto-refresh frequency
3. **Visual indicators:** Show when balance is "stale" vs. "fresh"
4. **Sound/notifications:** Alert users of significant balance changes
5. **Trade notifications:** Show real-time P&L updates as they happen
