import path from 'node:path';
import fs from 'node:fs';
import ci from 'miniprogram-ci';

const appid = 'wxe400905946b24f77';
const keyPath = process.argv[2];
const version = process.argv[3] || '1.0.0';
const desc = process.argv[4] || 'v1.0.0 首次提交：3D超市货架理货三消（含50关、新手引导与合规适龄提示）';

if (!keyPath || !fs.existsSync(keyPath)) {
  console.error('Usage: node tools/upload-wx.mjs <path-to-private.key> [version] [desc]');
  process.exit(1);
}

const project = new ci.Project({
  appid,
  type: 'miniGame',
  projectPath: path.resolve('wx-minigame'),
  privateKeyPath: path.resolve(keyPath),
  ignores: ['node_modules/**/*'],
});

const uploadResult = await ci.upload({
  project,
  version,
  desc,
  setting: {
    es6: true,
    minify: true,
  },
  onProgressUpdate: (info) => {
    if (typeof info === 'string') console.log(info);
    else if (info?.message) console.log(`[${info.status}] ${info.message}`);
  },
});

console.log('UPLOAD_SUCCESS:', JSON.stringify(uploadResult));
