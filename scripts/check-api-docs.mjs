import { loadProject, renderHtml } from 'typeref';
import config from '../typeref.config.mjs';

const project = loadProject(process.cwd(), config);
const files = await renderHtml(project, config);

if (!files.has('index.html')) {
  throw new Error('typeref did not generate the API reference index page');
}

process.stdout.write(`Checked ${files.size} typeref API reference pages.\n`);
