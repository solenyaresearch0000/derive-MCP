#!/bin/bash
echo "Testing REST-style endpoint..."
curl -X POST https://api.lyra.finance/public/get_all_currencies \
  -H "Content-Type: application/json" \
  -d '{}'
