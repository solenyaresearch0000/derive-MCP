#!/usr/bin/env node

/**
 * Check session key configuration and explain what's needed
 */

import dotenv from 'dotenv';
import crypto from 'crypto';

dotenv.config();

const DERIVE_WALLET = process.env.DERIVE_WALLET || "";
const DERIVE_PRIVATE_KEY = process.env.DERIVE_PRIVATE_KEY || "";

console.log("🔍 Session Key Configuration Check\n");
console.log("=" .repeat(60));

console.log("\n📋 Current Configuration:");
console.log(`   Main Wallet (DERIVE_WALLET): ${DERIVE_WALLET}`);

if (DERIVE_PRIVATE_KEY) {
  console.log(`   Session Key Private Key: Set (${DERIVE_PRIVATE_KEY.substring(0, 6)}...)`);

  // Try to derive the public address from the private key
  try {
    const key = DERIVE_PRIVATE_KEY.startsWith("0x")
      ? DERIVE_PRIVATE_KEY.slice(2)
      : DERIVE_PRIVATE_KEY;

    if (key.length === 64) {
      console.log(`   ✅ Private key format looks correct (64 hex chars)`);
      console.log(`\n💡 This private key will be used to sign API requests`);
    } else {
      console.log(`   ⚠️  Private key length: ${key.length} (expected 64)`);
    }
  } catch (error) {
    console.log(`   ❌ Error validating private key: ${error.message}`);
  }
} else {
  console.log(`   Session Key Private Key: ❌ NOT SET`);
  console.log(`\n⚠️  You have a session key public address:`);
  console.log(`   0x65E4fa918ecBDd6c5e234cEC6aE685A160C80709`);
  console.log(`\n   But you need the PRIVATE KEY of this wallet to sign API requests.`);
}

console.log("\n" + "=".repeat(60));
console.log("\n📚 How Derive Authentication Works:\n");

console.log("   1. Main Wallet (DERIVE_WALLET)");
console.log("      └─ This is YOUR wallet that owns the Derive account");
console.log("      └─ Address: " + DERIVE_WALLET);
console.log("");
console.log("   2. Session Key Wallet");
console.log("      └─ A separate wallet registered to act on your behalf");
console.log("      └─ Public Address: 0x65E4fa918ecBDd6c5e234cEC6aE685A160C80709");
console.log("      └─ Private Key: ??? (This is what you need!)");
console.log("");
console.log("   3. API Requests");
console.log("      └─ Send X-LyraWallet header: " + DERIVE_WALLET);
console.log("      └─ Sign with session key private key");
console.log("      └─ Derive verifies: 'Is this session key registered to this wallet?'");

console.log("\n" + "=".repeat(60));
console.log("\n✅ Solutions:\n");

console.log("   Option A: Export Session Key Private Key");
console.log("   ─────────────────────────────────────────");
console.log("   1. Check if Derive UI shows the private key");
console.log("   2. Settings → Developers → Session Keys");
console.log("   3. Look for 'Export' or 'Show Private Key' option");
console.log("");

console.log("   Option B: Create New Session Key (Recommended)");
console.log("   ───────────────────────────────────────────────");
console.log("   1. Create new MetaMask account (Account 2)");
console.log("   2. Export its private key from MetaMask");
console.log("   3. Register that address as session key on Derive");
console.log("   4. Add private key to .env:");
console.log("      DERIVE_PRIVATE_KEY=0x...");
console.log("");

console.log("   Option C: Test Without Authentication");
console.log("   ─────────────────────────────────────────");
console.log("   For now, you can use public endpoints:");
console.log("   • Market data (prices, orderbooks)");
console.log("   • Trade history (public)");
console.log("   • Funding rates");
console.log("   • Option settlements");
console.log("");
console.log("   Private endpoints require authentication:");
console.log("   • Your account info");
console.log("   • Your positions");
console.log("   • Your orders");
console.log("   • Placing trades");

console.log("\n" + "=".repeat(60));

if (!DERIVE_PRIVATE_KEY) {
  console.log("\n⚠️  Action Required:");
  console.log("   Set DERIVE_PRIVATE_KEY in your .env file");
  console.log("   with the private key of a session key wallet.");
  process.exit(1);
} else {
  console.log("\n✅ Configuration looks complete!");
  console.log("   Try running: node test-credentials.js");
}
