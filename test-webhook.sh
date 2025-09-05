#!/bin/bash

echo "🧪 Testing webhook endpoint..."

# Test if webhook endpoint is accessible
echo "Testing webhook endpoint accessibility:"
curl -X POST http://localhost:3000/api/webhooks/stripe \
  -H "Content-Type: application/json" \
  -d '{"test": "ping"}' \
  -w "\nStatus: %{http_code}\n"

echo -e "\n🔍 Testing webhook test endpoint:"
curl -X POST http://localhost:3000/api/test-webhook \
  -H "Content-Type: application/json" \
  -d '{"test": "webhook test"}' \
  -w "\nStatus: %{http_code}\n"

echo -e "\n✅ Basic connectivity test complete!"
echo "Now check your terminal for webhook logs..."