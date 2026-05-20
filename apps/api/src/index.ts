import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Initialize Supabase Admin Client for privileged operations
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Sumber Berkah API is running' });
});

// Example Webhook for Payment Gateway
app.post('/webhooks/payment', async (req, res) => {
  const { transaction_status, order_id } = req.body;
  // This is where you would integrate Midtrans/Xendit logic
  console.log(`Payment Webhook Received: Order ${order_id} is ${transaction_status}`);
  
  if (transaction_status === 'settlement' || transaction_status === 'capture') {
    // Update order status in Supabase securely (bypass RLS as Service Role)
    const { error } = await supabase
      .from('orders')
      .update({ status: 'PAID' })
      .eq('id', order_id);
      
    if (error) {
      console.error('Failed to update order status:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  res.status(200).json({ status: 'Success' });
});

app.listen(PORT, () => {
  console.log(`🚀 API Server running on port ${PORT}`);
});
