import { readFile } from 'node:fs/promises';
import { Eyes } from '@applitools/eyes-images';
import type { PlannedItem } from './plan.js';

export interface ProcessContext {
  apiKey: string;
  serverUrl: string;
}

/** Opens one Eyes test per file and checks the image against its baseline. */
export async function processItem(item: PlannedItem, context: ProcessContext): Promise<void> {
  const eyes = new Eyes();
  eyes.setApiKey(context.apiKey);
  eyes.setServerUrl(context.serverUrl);
  try {
    await eyes.open('eyes-folder-check', item.testName);
    await eyes.checkImage(await readFile(item.path), item.testName);
    await eyes.close(false);
  } finally {
    await eyes.abortIfNotClosed();
  }
}
