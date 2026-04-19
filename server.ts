import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import { Configuration, PlaidApi, PlaidEnvironments, Products, CountryCode } from 'plaid';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Plaid Configuration & Client Initialization
let plaidClient: PlaidApi | null = null;

function getPlaidClient(): PlaidApi {
  if (!plaidClient) {
    const clientId = process.env.PLAID_CLIENT_ID;
    const secret = process.env.PLAID_SECRET;

    if (!clientId || !secret) {
      throw new Error('MISSING_PLAID_CREDENTIALS');
    }

    const configuration = new Configuration({
      basePath: PlaidEnvironments[process.env.PLAID_ENV || 'sandbox'],
      baseOptions: {
        headers: {
          'PLAID-CLIENT-ID': clientId,
          'PLAID-SECRET': secret,
        },
      },
    });
    plaidClient = new PlaidApi(configuration);
  }
  return plaidClient;
}

// In-memory store for demo (In production, use a secure database)
let ACCESS_TOKEN: string | null = null;
let ITEM_ID: string | null = null;

// API Routes
app.post('/api/create_link_token', async (req, res) => {
  try {
    const client = getPlaidClient();
    const configs = {
      user: { client_user_id: 'user-id' },
      client_name: 'FlexiPay BNPL',
      products: [Products.Auth, Products.Transactions],
      country_codes: [CountryCode.Us],
      language: 'en',
    };
    const createTokenResponse = await client.linkTokenCreate(configs);
    res.json(createTokenResponse.data);
  } catch (error: any) {
    if (error.message === 'MISSING_PLAID_CREDENTIALS') {
      return res.status(400).json({ 
        error: 'Missing Plaid API keys. Please set PLAID_CLIENT_ID and PLAID_SECRET in the Settings menu.' 
      });
    }
    console.error('Plaid Link Token Error:', error.response?.data || error.message);
    res.status(500).json({ error: error.response?.data?.error_message || 'Could not create link token' });
  }
});

app.post('/api/exchange_public_token', async (req, res) => {
  const { public_token } = req.body;
  try {
    const client = getPlaidClient();
    const response = await client.itemPublicTokenExchange({
      public_token: public_token,
    });
    ACCESS_TOKEN = response.data.access_token;
    ITEM_ID = response.data.item_id;
    res.json({ success: true });
  } catch (error: any) {
    console.error('Plaid Token Exchange Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Could not exchange public token' });
  }
});

app.get('/api/auth', async (req, res) => {
  if (!ACCESS_TOKEN) return res.status(400).json({ error: 'Not connected' });
  try {
    const client = getPlaidClient();
    const response = await client.authGet({ access_token: ACCESS_TOKEN });
    res.json(response.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/transactions', async (req, res) => {
  if (!ACCESS_TOKEN) return res.status(400).json({ error: 'Not connected' });
  try {
    const client = getPlaidClient();
    const response = await client.transactionsGet({
      access_token: ACCESS_TOKEN,
      start_date: '2023-01-01',
      end_date: '2023-12-31',
    });
    res.json(response.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Vite Middleware
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (req.originalUrl.includes('.') && !req.originalUrl.endsWith('.html')) {
        return next();
      }

      const url = req.originalUrl;
      try {
        let template = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

setupVite().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
