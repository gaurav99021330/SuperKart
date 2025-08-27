#!/bin/bash

echo "=== Today's Deals Admin Test Script ==="
echo ""

# Test if backend is running
echo "1. Testing backend connection..."
curl -s -o /dev/null -w "%{http_code}" http://localhost:9090/api/v1/products/all
if [ $? -eq 0 ]; then
    echo "✅ Backend is running"
else
    echo "❌ Backend is not responding"
    exit 1
fi

echo ""
echo "2. Testing products endpoint..."
PRODUCT_COUNT=$(curl -s http://localhost:9090/api/v1/products/all | grep -o '"id":[0-9]*' | wc -l)
echo "Found $PRODUCT_COUNT products"

echo ""
echo "3. Testing today's deals endpoint..."
DEALS_COUNT=$(curl -s http://localhost:9090/api/v1/products/todays-deals | grep -o '"id":[0-9]*' | wc -l)
echo "Found $DEALS_COUNT deals"

echo ""
echo "4. Frontend status..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:5180 | grep -q "200"; then
    echo "✅ Frontend is running on http://localhost:5180"
else
    echo "❌ Frontend is not responding"
fi

echo ""
echo "=== Admin URL: http://localhost:5180/admin/todays-deals ==="
echo "=== Make sure you're logged in as admin ==="
