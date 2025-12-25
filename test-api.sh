#!/bin/bash
curl -X POST https://api.lyra.finance/public \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_all_currencies","params":{}}'
