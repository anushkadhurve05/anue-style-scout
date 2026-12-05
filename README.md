# ANUE — AI-Powered Fashion & Beauty Store Assistant

**A luxury-inspired fashion and beauty storefront with an AI shopping assistant and automated order-request processing.**

<p align="center">
  <a href="https://anue-style-scout.lovable.app/">Visit the Live Website</a>
</p>

## Overview

ANUE is a web-based fashion, beauty, and lifestyle storefront built to demonstrate how an AI-powered customer assistant can be integrated with a website and business automation workflow.

The website provides a customer-facing shopping experience, while an n8n workflow handles product enquiries, retrieves inventory information from Google Sheets, collects order details, records confirmed order requests, and sends email notifications to the store owner.

This project combines frontend development, AI-assisted interactions, spreadsheet-based data management, and workflow automation in one system.

## Features

- **Luxury storefront:** Responsive website with fashion, beauty, and lifestyle sections.
- **AI shopping assistant:** Answers relevant questions about products and the store.
- **Product catalogue integration:** Retrieves product information from Google Sheets.
- **Product-specific search:** Handles enquiries about listed and unlisted products.
- **Order request workflow:** Collects customer details and order requirements through conversation.
- **Order confirmation:** Summarizes the request and asks for confirmation before submission.
- **Automated order records:** Saves confirmed order requests to a separate Google Sheets spreadsheet.
- **Email notifications:** Sends order-request information to the store owner through Gmail.
- **Conversation memory:** Maintains conversational context where configured.
- **Error handling:** Provides a response when the chatbot cannot complete a request.

## Technology Stack

| Technology | Purpose |
|---|---|
| Lovable | Website development and publishing |
| n8n | Workflow automation and AI agent orchestration |
| OpenAI API | Language model powering the assistant |
| Google Sheets | Product catalogue and order records |
| Gmail integration | Email notifications |
| GitHub | Source-code version control and documentation |

## System Architecture

The application follows a frontend-and-automation architecture.

1. **Customer interface:** A visitor opens the ANUE website and interacts with the floating chat assistant.
2. **Chat integration:** The website sends chat messages to the configured n8n chat endpoint.
3. **AI processing:** The n8n AI Agent interprets the customer's request and follows the configured system instructions.
4. **Inventory lookup:** The connected Google Sheets tool retrieves relevant product information.
5. **Order collection:** When a customer wants to place an order request, the assistant collects the necessary details and presents a summary for confirmation.
6. **Order recording:** After confirmation, the workflow records the order request in the Orders spreadsheet.
7. **Email notification:** The workflow sends an email notification to the store owner.
8. **Customer response:** The assistant responds according to the workflow result.

### Architecture Diagram

```mermaid
flowchart TD
    A[Customer] --> B[ANUE Website]
    B --> C[n8n Chat Workflow]
    C --> D[AI Agent]
    D --> E[Google Sheets: Products]
    D --> F[Order Confirmation]
    F --> G[Google Sheets: Orders]
    F --> H[Gmail Notification]
    D --> I[Chat Response]
    I --> B
```

## Data Management

The project uses two separate Google Sheets spreadsheets.

### Products Spreadsheet

Stores the product catalogue, including fields such as:

- Product ID
- Product name
- Category and subcategory
- Description
- Price
- Stock
- Variants
- Active status

### Orders Spreadsheet

Stores order-request information, including fields such as:

- Order ID and date
- Customer name and contact
- Product ID and product name
- Category and variant
- Quantity
- Unit price and total price
- Request status

The chatbot should use the connected catalogue as its source of product information rather than inventing product names, prices, or availability.

## Testing and Validation

The following behaviours have been tested on the published website:

- Product enquiries for items in the catalogue.
- Handling enquiries about products not listed in the catalogue.
- Retrieving product information from the inventory spreadsheet.
- Collecting order details through conversation.
- Asking for confirmation before submitting an order request.
- Recording order requests in the Orders spreadsheet.
- Sending email notifications to the store owner.
- Connecting the published website to the n8n workflow.

These tests validate the demonstrated workflow; they do not imply that payment processing or commercial fulfilment has been implemented.

## Limitations

- The current implementation records order requests; it does not process payments.
- Order fulfilment and delivery require a separate process.
- Product answers depend on the catalogue data and workflow configuration.
- The assistant's availability depends on the connected services and their usage limits.
- The website's published availability does not guarantee that all backend services will always be available.

## Security and Privacy

- API keys, passwords, and credentials must remain in secure configuration settings.
- Private webhook URLs must not be committed to a public repository.
- Real customer information and order records must not be included in public files or screenshots.
- Only fictional or anonymized data should be used for demonstrations.
- Customer information should be handled according to an appropriate privacy notice and data-retention policy.

## Running the Project Locally

The frontend source code is maintained in this repository. To run it locally, first ensure that Node.js and npm are installed.

```bash
git clone https://github.com/anushkadhurve05/anue-style-scout.git
cd anue-style-scout
npm install
npm run dev
```

The exact commands and environment configuration may vary depending on the repository's current project structure.

The n8n workflow and connected services require separate configuration. Do not place credentials or private webhook URLs directly in frontend source code.

## Future Improvements

- More precise product search and filtering for larger catalogues.
- Improved handling of ambiguous product enquiries.
- Customer order-status enquiries.
- More comprehensive automated testing and monitoring.
- Additional accessibility and mobile usability improvements.
- Payment integration if required for a future commercial version.

## Project Links

- **Live Website:** https://anue-style-scout.lovable.app/
- **GitHub Repository:** https://github.com/anushkadhurve05/anue-style-scout

## Project Purpose

ANUE is a portfolio project demonstrating frontend development, AI-assisted customer interactions, spreadsheet-based inventory management, and business workflow automation.

It illustrates how separate tools can be connected to create a practical customer-service and order-request system.

---

*Built with Lovable, n8n, OpenAI, Google Sheets, and Gmail integration.*

