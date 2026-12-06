// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// tsup.config.ts

import { defineConfig } from "tsup";

// Bundles the required Noble hashing code so consumers do not resolve it at runtime.
export default defineConfig({
    noExternal: ["@noble/hashes"],
});
