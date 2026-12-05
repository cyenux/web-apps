/**
 * SPDX-FileCopyrightText: 2026 Euro-Office contributors
 * SPDX-FileCopyrightText: 2026 Halo Business
 * SPDX-License-Identifier: AGPL-3.0-only
 */

// Run from web-apps/build/: npm run test:scripts

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aboutHtml, LOCAL_LICENCE_URL } from '../../about-html.mjs';
import { themeDefines } from '../../theme.config.mjs';

function legal(commits, theme = 'halo-office') {
    process.env.BUILD_COMMITS = commits;
    process.env.BUILD_DATE = '2026-12-05';
    return aboutHtml(theme).legal;
}

test('halo-office About carries AGPL v3 + Section 7 notices with zero external URLs', () => {
    const out = aboutHtml('halo-office');
    process.env.BUILD_COMMITS = 'DesktopEditors=0123456789abcdef web-apps=fedcba9876543210';
    process.env.BUILD_DATE = '2026-12-05';
    const withCommits = aboutHtml('halo-office');

    assert.match(withCommits.legal, /Copyright \(C\) Ascensio System SIA, 2009-2026/);
    assert.match(withCommits.legal, /Copyright \(C\) 2025-2026 Euro-Office contributors/);
    assert.match(withCommits.legal, /Copyright \(C\) 2026 Halo Business/);
    assert.match(withCommits.legal, /Halo Office Desktop Editors — an open-source office suite tailored for Indonesia\./);
    assert.match(withCommits.legal, /not affiliated with, endorsed by, or sponsored by Ascensio System SIA or Euro-Office/);
    assert.match(withCommits.legal, /ONLYOFFICE is a trademark of Ascensio System SIA/);
    assert.match(withCommits.legal, /modified by Halo Business on <span>2026-12-05<\/span>/);
    assert.match(withCommits.legal, /\(AGPL-3\.0-only\) with the additional terms under its Section 7/);
    assert.match(withCommits.legal, /CC BY-SA 4\.0/);
    assert.match(withCommits.legal, /WITHOUT ANY WARRANTY/);
    assert.match(withCommits.legal, /The complete corresponding source code is available upon request from Halo Business in accordance with AGPL-3\.0 and LGPL\./);
    assert.doesNotMatch(withCommits.legal, /<a\b/);
    assert.doesNotMatch(withCommits.legal, /https?:\/\//);
    assert.doesNotMatch(withCommits.buildInfo, /<a\b/);
    assert.match(withCommits.buildInfo, /commit 0123456/);
    assert.ok(out.legal.length > 0);
});

test('halo-office editors link only to the local shipped LICENSE.txt with zero external links', () => {
    process.env.THEME = 'halo-office';
    process.env.BUILD_COMMITS = 'DesktopEditors=0123456789abcdef';
    process.env.BUILD_DATE = '2026-12-05';
    const html = JSON.parse(themeDefines().__ABOUT_LEGAL__);
    assert.equal(LOCAL_LICENCE_URL, '../../../LICENSE.txt');
    assert.match(html, /<a href="\.\.\/\.\.\/\.\.\/LICENSE\.txt"[^>]*>View licence<\/a>/);
    assert.doesNotMatch(html, /GitHub/);
    assert.doesNotMatch(html, /https?:\/\//);
});

test('euro-office theme still renders its configured links when explicitly selected', () => {
    const html = legal('DocumentServer=0123456789abcdef web-apps=fedcba9876543210', 'euro-office');
    assert.match(html, /href="https:\/\/github\.com\/Euro-Office\/DocumentServer\/blob\/0123456789abcdef\/LICENSE"/);
});
