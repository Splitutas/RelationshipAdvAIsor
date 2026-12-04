import { parseExport } from './lib/export';
import { getSettings, saveSettings, saveThreads } from './lib/storage';
import type { BgResponse } from './lib/types';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const apiKey = $<HTMLInputElement>('apiKey');
const myName = $<HTMLInputElement>('myName');
const exportZip = $<HTMLInputElement>('exportZip');
const status = $<HTMLDivElement>('status');

getSettings().then((s) => {
  apiKey.value = s.apiKey ?? '';
  myName.value = s.myName ?? '';
});

$<HTMLButtonElement>('testKey').addEventListener('click', async () => {
  const key = apiKey.value.trim();
  if (!key) {
    status.textContent = 'Paste a key first.';
    return;
  }
  status.textContent = 'Testing key...';
  const res: BgResponse = await chrome.runtime.sendMessage({ type: 'testKey', apiKey: key });
  status.textContent = res.ok ? `Key works: ${res.modelName} is available. Click Save to keep it.` : res.error;
});

$<HTMLButtonElement>('save').addEventListener('click', async () => {
  await saveSettings({ apiKey: apiKey.value.trim(), myName: myName.value.trim() });
  status.textContent = 'Settings saved.';

  const file = exportZip.files?.[0];
  if (file) {
    status.textContent += '\nParsing export...';
    const threads = await parseExport(file, myName.value.trim());
    await saveThreads(threads);
    status.textContent += `\nSaved ${threads.length} threads.`;
  }
});
