import {spawnSync} from "node:child_process";
const npm=process.platform==="win32"?"npm.cmd":"npm";
const r=spawnSync(npm,["test"],{
  stdio:"inherit",env:{...process.env,SAMPLE_BASE_PATH:"/sample2"},shell:process.platform==="win32"
});
process.exit(r.status??1);
