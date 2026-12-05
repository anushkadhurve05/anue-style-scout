# Anue Style Scout

Build ANUE — A Premium Fashion, Beauty & Lifestyle E-commerce Website

Project overview

Create a polished, modern, luxury e-commerce website for ANUE, a fictional premium fashion, beauty, and lifestyle brand.

The website must look like a sophisticated commercial brand, not a student project, generic template, or basic AI-generated storefront.

The goal is to create a visually impressive, responsive storefront with an integrated AI shopping assistant powered by an existing n8n automation workflow.

1. Brand identity

Brand name: ANUE

Brand positioning: Modern luxury, understated elegance, refined femininity, and premium lifestyle.

Brand tagline: FASHION · BEAUTY · LIFESTYLE

Use the approved ANUE logo as the primary brand identity. The main logo features elegant serif lettering with a small star accent and the brand tagline. Secondary monograms may be used on category pages, provided they remain consistent with the primary identity.

Colour palette

Use a restrained, coordinated palette:

Warm ivory: #F5F0E8

Champagne gold: #C5AD7A

Muted taupe: #B5A18C

Espresso brown: #45362E

Soft black: #252321

White: #FFFFFF

Use ivory and white as the primary backgrounds, espresso or soft black for text, and champagne gold sparingly for accents.

Avoid excessive gold, glossy gradients, bright colours, cartoon illustrations, and unnecessary decorative elements.

Typography

Pair elegant, high-contrast serif typography for headings with clean, readable sans-serif typography for body text and navigation.

Use generous spacing, consistent alignment, subtle borders, and a clear visual hierarchy.

2. Homepage design

Create a premium editorial-style homepage.

Announcement bar

Include a slim, understated announcement bar at the top for a short brand message. Do not invent delivery promises or discounts.

Header

Include:

ANUE logo on the left or centre, depending on the layout.

Navigation links: HOME, FASHION, BEAUTY, ABOUT ANUE.

Search icon.

Shopping bag icon if a functional cart is implemented.

Keep the header elegant and uncluttered. Make it responsive on mobile devices.

Hero section

Create a large, visually striking editorial hero featuring high-quality fashion photography, refined typography, and generous negative space.

Suggested headline: “Elegance, in Every Detail.”

Supporting text: “Discover a considered collection of fashion, beauty and everyday essentials.”

Include a primary button labelled “EXPLORE THE COLLECTION” and a secondary link to the beauty collection.

The hero should feel like a luxury brand campaign rather than a conventional online shop banner.

Featured collections

Create two visually distinct collection sections:

FASHION — clothing, bags and accessories.

BEAUTY & PERSONAL CARE — skincare, haircare and selected beauty essentials.

Use large editorial photographs, concise headings, and subtle hover effects.

Curated products

Display a carefully selected collection of products in an elegant product grid.

Each product card should support:

Product image.

Product name.

Category.

Price.

Optional colour or size variants when configured.

A product details action.

Keep the cards consistent and avoid overcrowding the page.

Use clearly identified sample catalogue data. Do not invent real customer reviews, certifications, brand partnerships, or product claims.

Brand story

Add a short section introducing ANUE's philosophy of light, grace, simplicity, and considered design.

Footer

Include links for About, Contact, Fashion, Beauty, Privacy Policy, and Terms. Use placeholder contact details only when clearly marked as placeholders.

3. Product catalogue and categories

Create a structured catalogue with two main categories.

Fashion

Include sample products such as:

Tailored tops.

Dresses.

Shirts and trousers.

Bags.

Fashion accessories.

Beauty and personal care

Include sample products such as:

Facial cleansers.

Moisturisers.

Serums.

Haircare products.

Everyday personal-care essentials.

Use a consistent product-data structure containing product ID, name, category, description, price, availability, and any relevant variants.

Product prices and availability shown by the chatbot must come from the connected inventory data, not invented AI responses.

The initial version should use a curated catalogue rather than hundreds of products.

4. AI shopping assistant

Integrate a floating chatbot button in the bottom-right corner of the website.

The chatbot should feel like a natural part of the ANUE brand. Use a minimal icon, a refined chat panel, readable messages, and understated colours.

When clicked, the chat panel should open without navigating the customer away from the current page.

Suggested welcome message:

“Welcome to ANUE. How may I assist you today?”

The chatbot should support:

Product searches.

Product price enquiries.

Availability checks.

Questions about catalogue information.

Order requests.

Customer detail collection.

Order summaries and explicit confirmation before submission.

The assistant must remain restricted to relevant store enquiries.

5. Connect to the existing n8n workflow

Use the existing n8n workflow as the backend rather than rebuilding the automation.

The existing workflow uses:

An AI Agent and chat model.

Google Sheets for product inventory.

Google Sheets for order records.

Gmail for order-request notifications.

Conversation memory where configured.

Connect the website chat interface to the appropriate n8n chat endpoint using the supported integration method.

Preserve the working inventory lookup, order confirmation, order-record storage, and email notification logic.

Do not expose API keys, credentials, private webhook secrets, or other sensitive information in frontend JavaScript.

Handle connection errors gracefully. If the chatbot is unavailable, show a clear message instead of pretending that an order was submitted.

Do not claim an order was saved or an email was sent unless the backend confirms success.

6. Design and interaction requirements

The website must:

Be fully responsive on desktop, tablet, and mobile.

Have consistent spacing, typography, and colours.

Use high-quality, appropriately licensed or generated product imagery.

Include subtle transitions and hover states.

Provide accessible contrast, keyboard navigation, and visible focus states.

Avoid excessive animations and unnecessary pop-ups.

Load efficiently and avoid oversized images.

Keep navigation and chatbot controls usable on small screens.

The result should resemble a thoughtfully art-directed luxury e-commerce brand.

7. Technical requirements

Generate clean, maintainable HTML, CSS, and JavaScript, or use the framework supported by the selected website-generation tool.

Separate the website interface from the n8n backend logic.

Keep product information structured so the catalogue can be updated easily.

If the tool generates a static frontend, do not simulate real ordering, payment, inventory updates, or chatbot functionality with fake responses.

Use the actual connected backend for live features and clearly identify any demonstration-only functionality.

Do not implement real payment processing in this initial version.

8. Deliverables

Generate:

A complete homepage.

Fashion and beauty category sections or pages.

Reusable product cards.

A responsive navigation header and footer.

A floating chatbot interface.

The necessary frontend integration points for the existing n8n workflow.

Clear setup instructions.

A short explanation of which features are functional and which still require configuration.

The final result should feel like a premium, coherent ANUE brand experience that is suitable for a software portfolio, GitHub project, and technical demonstration.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://anue-style-scout.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d5cf4f1b-07f2-564c-99e5-07a23a595e19).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
