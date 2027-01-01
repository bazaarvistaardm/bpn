import { defineConfig } from "@playwright/test";
const url="http://127.0.0.1:4173"+(process.env.SAMPLE_BASE_PATH || "")+"/";
export default defineConfig({
 testDir:"./tests",
 use:{baseURL:url,launchOptions:process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE,args:["--no-sandbox","--disable-dev-shm-usage"]}:{}},
 webServer:{command:"node scripts/serve.mjs",url,reuseExistingServer:false},
 workers:1,
});
