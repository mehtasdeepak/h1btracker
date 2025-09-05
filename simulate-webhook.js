// Test webhook events locally
// Run with: node simulate-webhook.js

const crypto = require('crypto');

// Sample checkout.session.completed event
const testEvent = {
  id: 'evt_test_webhook',
  object: 'event',
  created: Math.floor(Date.now() / 1000),
  type: 'checkout.session.completed',
  data: {
    object: {
      id: 'cs_test_123',
      object: 'checkout.session',
      customer: 'cus_test_123',
      subscription: 'sub_test_123',
      metadata: {
        supabase_user_id: 'test-user-123',
        plan_name: 'basic'
      }
    }
  }
};

const payload = JSON.stringify(testEvent);
const secret = 'whsec_XXYbq2JIz7JsFNrW38ohvF7LhqTFPd1f';
const timestamp = Math.floor(Date.now() / 1000);

// Create Stripe signature
const signature = crypto
  .createHmac('sha256', secret)
  .update(timestamp + '.' + payload)
  .digest('hex');

const stripeSignature = `t=${timestamp},v1=${signature}`;

console.log('🧪 Simulated Stripe Webhook Event');
console.log('Payload:', payload);
console.log('Signature:', stripeSignature);
console.log('\n📝 Test this with:');
console.log(`curl -X POST http://localhost:3000/api/webhooks/stripe \\
  -H "Content-Type: application/json" \\
  -H "Stripe-Signature: ${stripeSignature}" \\
  -d '${payload.replace(/'/g, "\\'")}' \\
  -v`);