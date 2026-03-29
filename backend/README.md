# Backend

## Setup

1. Install dependencies:

   ```bash
   cd backend
   npm install
   ```

2. Create `.env` file in the `backend` root directory:

 ```bash
   PORT = 8000
   MONGO_URL = mongodb://127.0.0.1:27017/invoice_db
  ```

3. Run the server:

   ```bash
   npm run start
   ```
   
   It will runs `nodemon server.js`, after that initially it will add the products data in product master collection usind seed.js
   
