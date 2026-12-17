# Constitution - coolbymood MVP

## 1. MVP Purpose
To launch a functional online store for **coolbymood** in Córdoba, Argentina, focusing on personalized products (sublimation/printing on textiles—such as T-shirts, sweatshirts, pants, and jackets—as well as bottles, planners, mugs, cups, and caps) and sticker services.
The initial goal is to validate demand, capture orders/inquiries—including personalization details—and streamline the finalization and payment process via WhatsApp.

## 2. MVP Scope (In-Scope)
- **Product and Service Catalog:** Categorized display (Textiles, Drinkware/Objects, Stationery/Planners, Stickers) with information regarding personalization options.
- **Selection and Personalization:** Ability to select variants, sizes, or models where applicable, along with a field for notes/personalization details (design, text, color, ideas, or references) to be coordinated via WhatsApp.
- **Shopping Cart:** Functionality to add items, adjust quantities, review personalization notes, and remove items.
- **Guest Checkout:** Collection of the customer's name, phone number/contact info, and delivery address (within Córdoba), with an optional field for an email address.
- **Order Finalization via WhatsApp + Payment via Alias:** Generation of an order summary, with a redirect to WhatsApp containing the order details; this allows for final coordination of personalization and payment via an "alias" (digital payment identifier) ​​provided during the chat.
- **Basic Admin Panel:** Management of products, pricing (in ARS/`$`), and stock availability, as well as a view for managing incoming orders and requests.
- **Client API Fetching via `/hooks`:** Encapsulate client-side API queries and mutations in custom hooks under `hooks/` (backing on `services/`/`lib/` for request helpers and a query/caching client or clean state handling rather than manual `fetch` inside `useEffect` in components). Keep `stores/` focused on persistent global client state (such as cart state).

## 3. Out-of-Scope (Future Versions)
- Integrated payment gateway (e.g., Mercado Pago—reserved for future versions).
- Physical storefront / in-store pickup (currently limited to home delivery).
- Mandatory user registration or customer accounts (purchases are made as a guest). - Automatic calculation of complex shipping rates or multi-currency support (base currency: **ARS**).
- Advanced AI features (recommendation engines, sophisticated automated chat, etc.) to be evaluated following MVP validation.

## 4. Key Operational Rules
- **Currency:** Argentine Pesos (`ARS`).
- **Customer email:** Always optional at checkout; never block order submission due to a missing email address.
- **Pricing and server-side data:** Validate and calculate totals on the backend before generating the order summary.
- **Client API Fetching via `/hooks`:** Encapsulate client-side API queries and mutations in custom hooks under `hooks/` (backed by request helpers in `services/` or `lib/` and a caching/query client or clean state handling, rather than manual `fetch` inside `useEffect` in components). Keep `stores/` focused on persistent global client state (such as cart state), and keep server-side reads/mutations in Server Components, Server Actions, or server services.