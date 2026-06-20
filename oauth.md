# Polish Google OAuth Login

## Summary

Polish the existing Google OAuth integration: add Google icon, add Google login to register page, improve documentation.

## Files to Change

### 1. CREATE `src/components/ui/google-icon.tsx`

Reusable Google "G" logo SVG component. Accepts optional `className`. Defaults to `h-4 w-4` to match button's `[&_svg]:size-4` rule.

```tsx
import { cn } from "@/lib/utils/cn";

interface GoogleIconProps {
  className?: string;
}

export function GoogleIcon({ className }: GoogleIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-4 w-4", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}
```

### 2. MODIFY `src/app/(auth)/masuk/page.tsx`

- Import `GoogleIcon` from `@/components/ui/google-icon`
- Add `<GoogleIcon />` before button text inside the Google `<Button>`

No other changes — existing handler, state, and layout stay the same.

### 3. MODIFY `src/app/(auth)/daftar/page.tsx`

**Additions:**
- Import `loginWithGoogle` from `@/actions/auth`
- Import `GoogleIcon` from `@/components/ui/google-icon`
- Add `useState(false)` for `googlePending`
- Add `handleGoogleLogin` async function (identical pattern to masuk page)
- Add a card section above the existing form with:
  - Google button (outline variant, full width) with `<GoogleIcon />` + text "Daftar dengan Google"
  - "atau" divider (same pattern as masuk page)

**What stays the same:**
- Existing register form + handleRegister + success state — completely untouched

### 4. MODIFY `SETUP.md`

Update the "Konfigurasi Google OAuth (Opsional)" section:
- Add Authorized JavaScript origins (`http://localhost:3000`, production URL)
- Add note about app's callback route `/api/auth/callback` vs Supabase callback
- Expand troubleshooting with Google-specific errors
- Add verification steps (check Supabase Auth → Users)

## Verification

After changes:
1. `npm run build` — Must pass with no errors
2. `npm run lint` — Must pass with no errors
3. Manual: Open `/masuk` — Google button shows icon
4. Manual: Open `/daftar` — Google button shows icon, clicking triggers OAuth redirect
5. Manual: Complete Google OAuth flow — redirects to `/dashboard` or `/toko?welcome=1`

