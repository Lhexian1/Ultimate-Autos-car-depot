# Firestore Security Rules Specification — Ultimate Autos NG

## 1. Data Invariants
1. **Vehicles (`/vehicles/{vehicleId}`)**:
   - Publicly readable for vehicle discovery (`get`, `list`).
   - Only verified admins (`isAdmin()`) may `create`, `update`, or `delete` vehicles.
   - `createdAt` is immutable and must equal `request.time` on creation.
   - `updatedAt` must equal `request.time` on both creation and update.
   - `images` array is bounded (`<= 10` items), and all string fields have strict `.size()` limits.
   - `status` is strictly `'Available' | 'Sold'`; `condition` is `'Foreign Used' | 'Locally Used'`.

2. **Enquiries (`/enquiries/{enquiryId}`)**:
   - Contains customer PII (`fullName`, `phone`, `whatsapp`, `email`).
   - Public visitors may `create` an enquiry ONLY if `status == 'New'`, `internalNotes == ''`, `consent == true`, `createdAt == request.time`, `updatedAt == request.time`, and all fields match the strict schema and length limits.
   - `get`, `list`, `update`, and `delete` are strictly restricted to `isAdmin()`. Non-admins can never read or scrape enquiries.

3. **Site Content (`/site_content/{docId}`)**:
   - Only `docId == 'main'` is permitted for public `get`.
   - Only `isAdmin()` may `create`, `update`, or `delete` site content, with bounded arrays (`faqs <= 20`, `reviews <= 10`) and `updatedAt == request.time`.

4. **Admins (`/admins/{uid}`)**:
   - Users can `get` only their own `/admins/{uid}` marker (`request.auth.uid == uid`) or if `isAdmin()`.
   - Only existing `isAdmin()` can manage `/admins/{uid}`.

## 2. "Dirty Dozen" Attack Payloads
1. **Unauthenticated Vehicle Create**: `{ make: "Lexus", ... }` without auth -> `PERMISSION_DENIED`.
2. **Non-Admin Vehicle Delete**: Authenticated standard user calls `deleteDoc` on `/vehicles/v1` -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on Vehicle**: Admin or attacker adds `isCertifiedByGovt: true` to `/vehicles/{id}` -> `PERMISSION_DENIED` (`hasOnly` check).
4. **Email Spoofing Admin Bypass**: Token with `email: "alexanderdivine441@gmail.com"` and `email_verified: false` attempts write -> `PERMISSION_DENIED`.
5. **PII Blanket Read on Enquiries**: Unauthenticated or non-admin user calls `getDocs(collection(db, 'enquiries'))` -> `PERMISSION_DENIED`.
6. **PII Single Doc Get on Enquiries**: Non-admin calls `getDoc(doc(db, 'enquiries', 'e1'))` -> `PERMISSION_DENIED`.
7. **Enquiry Status Shortcutting on Create**: Visitor creates enquiry with `status: "Completed"` or `internalNotes: "approved"` -> `PERMISSION_DENIED`.
8. **Enquiry Consent Bypass**: Visitor creates enquiry with `consent: false` -> `PERMISSION_DENIED`.
9. **Resource Poisoning via Oversized ID**: Create doc with 300-char ID `/enquiries/aaaa...` -> `PERMISSION_DENIED` (`isValidId`).
10. **Resource Poisoning via Oversized String**: Vehicle `description` > 2000 chars or Enquiry `message` > 2000 chars -> `PERMISSION_DENIED`.
11. **Timestamp Forgery**: Create enquiry with backdated `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
12. **Privilege Escalation on Admins**: Non-admin tries to write `/admins/{myUid}` -> `PERMISSION_DENIED`.
