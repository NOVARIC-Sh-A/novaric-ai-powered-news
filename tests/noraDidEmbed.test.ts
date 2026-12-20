import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { NORA_PATH, routeNoraFromLocation } from '../utils/noraNavigation';

const read = (relative: string) => fs.readFileSync(path.resolve(process.cwd(), relative), 'utf8');

describe('Nora live D-ID embed', () => {
  it('opens the Nora profile from /nora and the existing query page', () => {
    assert.equal(NORA_PATH, '/nora');
    assert.deepEqual(routeNoraFromLocation('/nora', ''), { page: 'noraAiProfile' });
    assert.deepEqual(routeNoraFromLocation('/nora/', ''), { page: 'noraAiProfile' });
    assert.deepEqual(routeNoraFromLocation('/', '?page=noraAiProfile'), { page: 'noraAiProfile' });
    assert.equal(routeNoraFromLocation('/metodologjia', ''), null);
    assert.equal(routeNoraFromLocation('/', '?page=newsList'), null);
  });

  it('mounts the D-ID frame on the Nora page with the studio embed attributes', () => {
    const page = read('components/NoraAiProfilePage.tsx');
    const embed = read('components/NoraDidAgentEmbed.tsx');
    assert.match(page, /Talk to Nora Live/);
    assert.match(page, /Fol drejtpërdrejt me Norën/);
    assert.match(page, /NoraDidAgentEmbed/);
    assert.match(page, /PARAGON®/);
    assert.match(page, /NOVARIC®/);
    assert.match(embed, /nora-did-agent-container/);
    assert.match(embed, /https:\/\/agent\.d-id\.com\/v2\/index\.js/);
    assert.match(embed, /data-mode', 'full'/);
    assert.match(embed, /ck_bJb6Gtzknmd7OKX8Rr3UZ/);
    assert.match(embed, /v2_agt_w5-sOvj2/);
    assert.match(embed, /data-name', 'did-agent'/);
    assert.match(embed, /data-monitor', 'true'/);
    assert.match(embed, /data-target-id', NORA_DID_TARGET_ID/);
    assert.match(embed, /removeDidAgentScript/);
  });

  it('wires /nora through the SPA router and keeps D-ID reachable', () => {
    const app = read('App.tsx');
    assert.match(app, /routeNoraFromLocation/);
    assert.match(app, /NORA_PATH/);
    assert.match(read('nginx.conf'), /location = \/nora/);
    const csp = read('staticwebapp.config.json');
    assert.match(csp, /https:\/\/agent\.d-id\.com/);
    assert.match(csp, /https:\/\/\*\.d-id\.com/);
    assert.match(csp, /wss:\/\/\*\.d-id\.com/);
    assert.match(csp, /microphone=\(self\)/);
    assert.match(csp, /camera=\(self\)/);
    assert.match(read('sitemap.xml'), /https:\/\/media\.novaric\.al\/nora/);
  });
});
