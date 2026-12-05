import { describe, expect, it } from 'vitest';
import { resolveInstall } from '../../src/config.js';

describe('install detection (Windows folders and EFFECTCRAFT_DIR)', () => {
  const win = (cli: string, env: NodeJS.ProcessEnv = { ProgramFiles: 'C:\\Program Files' }) => resolveInstall(env, (p) => p === cli, 'win32', 'C:\\Users\\u');
  it('finds effectcraft-cli in Program Files and in the ArtCraft Launcher folder', () => {
    expect(win('C:\\Program Files\\EffectCraft\\effectcraft-cli.exe').cli).toBe('C:\\Program Files\\EffectCraft\\effectcraft-cli.exe');
    expect(win('C:\\Program Files\\ArtCraft\\EffectCraft\\effectcraft-cli.exe').cli).toBe('C:\\Program Files\\ArtCraft\\EffectCraft\\effectcraft-cli.exe');
  });
  it('takes EFFECTCRAFT_DIR naming a folder called like the app', () => {
    const cli = 'D:\\Tools\\EffectCraft\\effectcraft-cli.exe';
    expect(win(cli, { EFFECTCRAFT_DIR: 'D:\\Tools\\EffectCraft' }).cli).toBe(cli);
  });
  it('still takes EFFECTCRAFT_DIR naming the executable itself', () => {
    const cli = 'D:\\Tools\\EffectCraft\\effectcraft-cli.exe';
    expect(win(cli, { EFFECTCRAFT_DIR: cli }).cli).toBe(cli);
    const mac = resolveInstall({ EFFECTCRAFT_DIR: '/Applications/EffectCraft.app' }, (p) => p === '/Applications/EffectCraft.app/Contents/MacOS/effectcraft-cli', 'darwin', '/Users/u');
    expect(mac.cli).toBe('/Applications/EffectCraft.app/Contents/MacOS/effectcraft-cli');
  });
});
