import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const ROOT = process.cwd();
const API_DIR = path.join(ROOT, 'app', 'api');
const BACKUP_DIR = path.join(ROOT, '.api-backup');

let movedApi = false;

try {
  if (fs.existsSync(API_DIR)) {
    if (fs.existsSync(BACKUP_DIR)) {
      fs.rmSync(BACKUP_DIR, { recursive: true, force: true });
    }
    fs.renameSync(API_DIR, BACKUP_DIR);
    movedApi = true;
    console.log('Temporarily excluded app/api for static export...');
  }

  console.log('Running Next.js static export build...');
  execSync('npx next build', {
    stdio: 'inherit',
    env: {
      ...process.env,
      STATIC_EXPORT: 'true',
    },
  });
} finally {
  if (movedApi && fs.existsSync(BACKUP_DIR)) {
    if (fs.existsSync(API_DIR)) {
      fs.rmSync(API_DIR, { recursive: true, force: true });
    }
    fs.renameSync(BACKUP_DIR, API_DIR);
    console.log('Restored app/api.');
  }
}
