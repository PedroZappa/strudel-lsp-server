#!/usr/bin/env node
// Generic npm/GitHub release driver. Dry-run by default; mutations require
// --apply, and the publication trigger additionally requires --publish.
// No credentials are handled: npm and gh must already be authenticated.

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';

const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

function parseArgs(argv) {
  const out = {
    version: '',
    tag: '',
    operator: '',
    package: '',
    repo: '',
    environment: 'npm-release',
    branch: '',
    notesFile: '',
    changelog: 'CHANGELOG.md',
    packageJson: 'package.json',
    lockfile: 'package-lock.json',
    requireDoc: [],
    check: [],
    skipChecks: false,
    skipChangelogCheck: false,
    skipPrepare: false,
    apply: false,
    publish: false,
    commit: '',
    commitAll: false,
    pushBranch: true,
    pushAll: false,
    tagPolicy: true,
    noRelease: false,
    releaseTitle: '',
    allowPublished: false,
    requireProvenance: true,
    skipInstallCheck: false,
    visibilityAttempts: 40,
    visibilityDelayMs: 15000,
    report: '',
    workflowRef: '',
    workflowRepository: '',
    workflowPath: '',
    help: false,
  };
  const flags = {
    '--apply': 'apply',
    '--publish': 'publish',
    '--skip-checks': 'skipChecks',
    '--skip-changelog-check': 'skipChangelogCheck',
    '--skip-prepare': 'skipPrepare',
    '--commit-all': 'commitAll',
    '--no-push-branch': 'noPushBranch',
    '--push-all': 'pushAll',
    '--no-tag-policy': 'noTagPolicy',
    '--no-release': 'noRelease',
    '--allow-published': 'allowPublished',
    '--no-provenance': 'noProvenance',
    '--skip-install-check': 'skipInstallCheck',
    '--help': 'help',
  };
  const values = {
    '--version': 'version',
    '--tag': 'tag',
    '--operator': 'operator',
    '--package': 'package',
    '--repo': 'repo',
    '--environment': 'environment',
    '--branch': 'branch',
    '--notes-file': 'notesFile',
    '--changelog': 'changelog',
    '--package-json': 'packageJson',
    '--lockfile': 'lockfile',
    '--commit': 'commit',
    '--release-title': 'releaseTitle',
    '--visibility-attempts': 'visibilityAttempts',
    '--visibility-delay-ms': 'visibilityDelayMs',
    '--report': 'report',
    '--workflow-ref': 'workflowRef',
    '--workflow-repository': 'workflowRepository',
    '--workflow-path': 'workflowPath',
  };
  const arrays = { '--require-doc': 'requireDoc', '--check': 'check' };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (flags[arg]) {
      const key = flags[arg];
      if (key === 'noPushBranch') out.pushBranch = false;
      else if (key === 'noTagPolicy') out.tagPolicy = false;
      else if (key === 'noProvenance') out.requireProvenance = false;
      else out[key] = true;
      continue;
    }
    if (values[arg] || arrays[arg]) {
      const value = argv[index + 1];
      if (value === undefined || value.startsWith('--')) fail(`missing value for ${arg}`);
      index += 1;
      if (values[arg]) out[values[arg]] = value;
      else out[arrays[arg]].push(value);
      continue;
    }
    fail(`unknown argument: ${arg}`);
  }

  out.visibilityAttempts = Number(out.visibilityAttempts);
  out.visibilityDelayMs = Number(out.visibilityDelayMs);
  if (!Number.isInteger(out.visibilityAttempts) || out.visibilityAttempts < 1) {
    fail('--visibility-attempts must be a positive integer');
  }
  if (!Number.isInteger(out.visibilityDelayMs) || out.visibilityDelayMs < 0) {
    fail('--visibility-delay-ms must be a non-negative integer');
  }
  return out;
}

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

function step(message) {
  console.log(`\n== ${message}`);
}

function note(message) {
  console.log(`   ${message}`);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd ?? process.cwd(),
    encoding: 'utf8',
    env: options.env ?? process.env,
    maxBuffer: 16 * 1024 * 1024,
  });
  if (result.error) fail(`${command} failed to start: ${result.error.message}`);
  if (result.status !== 0 && !options.allowFailure) {
    const detail = [result.stdout, result.stderr].filter(Boolean).join('\n').trim();
    fail(`${command} ${args.join(' ')} failed (${result.status})\n${detail}`);
  }
  return {
    status: result.status ?? 1,
    stdout: (result.stdout ?? '').trim(),
    stderr: (result.stderr ?? '').trim(),
  };
}

function readJson(path) {
  if (!existsSync(path)) fail(`missing file: ${path}`);
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    fail(`invalid JSON in ${path}: ${error.message}`);
  }
}

function parseRepoSlug(url) {
  const value = url.replace(/\.git$/, '').trim();
  const ssh = /^[^@]+@[^:]+:([^/]+\/[^(/]+)$/.exec(value);
  if (ssh) return ssh[1];
  const https = /https?:\/\/[^/]+\/([^/]+\/[^(/]+)$/.exec(value);
  if (https) return https[1];
  return '';
}

function repoFromGit(options) {
  if (options.repo) return options.repo;
  const remote = run('git', ['remote', 'get-url', 'origin'], { allowFailure: true });
  const slug = remote.status === 0 ? parseRepoSlug(remote.stdout) : '';
  if (!slug) fail('cannot derive owner/repo from git origin; pass --repo owner/repo');
  return slug;
}

function sleep(ms) {
  return new Promise((done) => setTimeout(done, ms));
}

async function waitForVisibility(packageName, version, attempts, delayMs) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const result = run('npm', ['view', `${packageName}@${version}`, 'version', '--prefer-online'], {
      allowFailure: true,
    });
    if (result.status === 0 && result.stdout === version) return attempt;
    if (attempt < attempts) await sleep(delayMs);
  }
  return 0;
}

function sha1File(path) {
  return createHash('sha1').update(readFileSync(path)).digest('hex');
}

function sha512Integrity(path) {
  return `sha512-${createHash('sha512').update(readFileSync(path)).digest('base64')}`;
}

function findTarball(directory) {
  const files = readdirSync(directory).filter((name) => name.endsWith('.tgz'));
  if (files.length !== 1) fail(`expected one tarball in ${directory}, found ${files.length}`);
  return join(directory, files[0]);
}

function verifyPublishedTarball(packageName, version, registry, tempRoot) {
  const directory = join(tempRoot, 'pack');
  mkdirSync(directory, { recursive: true });
  run('npm', ['pack', `${packageName}@${version}`, '--pack-destination', directory, '--silent'], {
    cwd: tempRoot,
  });
  const tarball = findTarball(directory);
  const shasum = sha1File(tarball);
  const integrity = sha512Integrity(tarball);
  if (registry.dist?.shasum && registry.dist.shasum !== shasum) {
    fail(`tarball shasum mismatch: local ${shasum}, registry ${registry.dist.shasum}`);
  }
  if (registry.dist?.integrity && registry.dist.integrity !== integrity) {
    fail(`tarball integrity mismatch: local ${integrity}, registry ${registry.dist.integrity}`);
  }
  return { shasum, integrity };
}

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) return null;
  return response.json();
}

function decodeEnvelope(attestation) {
  try {
    const envelope = attestation.bundle?.dsseEnvelope;
    if (!envelope?.payload) return null;
    return JSON.parse(Buffer.from(envelope.payload, 'base64').toString('utf8'));
  } catch {
    return null;
  }
}

async function verifyProvenance(packageName, version, integrity, options, repoSlug) {
  const url = `https://registry.npmjs.org/-/npm/v1/attestations/${packageName}@${version}`;
  const body = await fetchJson(url);
  const attestations = body?.attestations ?? [];
  const statements = attestations.map(decodeEnvelope).filter(Boolean);
  const slsa = statements.find((s) => s.predicateType === 'https://slsa.dev/provenance/v1');
  if (!slsa) {
    if (options.requireProvenance) fail('no SLSA v1 provenance attestation found');
    note('no SLSA v1 provenance attestation found (optional by flag)');
    return { checked: false };
  }
  const subject = slsa.subject?.[0]?.digest?.sha512 ?? '';
  const expected = Buffer.from(integrity.replace(/^sha512-/, ''), 'base64').toString('hex');
  if (subject && subject !== expected)
    fail('provenance subject digest does not match published integrity');
  const workflow = slsa.predicate?.buildDefinition?.externalParameters?.workflow ?? {};
  const expectedRef = options.workflowRef || `refs/tags/${options.tag}`;
  const expectedRepo = options.workflowRepository || `https://github.com/${repoSlug}`;
  if (workflow.ref && workflow.ref !== expectedRef)
    fail(`provenance workflow ref ${workflow.ref} != ${expectedRef}`);
  if (expectedRepo && workflow.repository && workflow.repository !== expectedRepo) {
    fail(`provenance repository ${workflow.repository} != ${expectedRepo}`);
  }
  if (options.workflowPath && workflow.path && workflow.path !== options.workflowPath) {
    fail(`provenance workflow path ${workflow.path} != ${options.workflowPath}`);
  }
  return {
    checked: true,
    ref: workflow.ref ?? '',
    repository: workflow.repository ?? '',
    path: workflow.path ?? '',
  };
}

function getTagPolicy(options, repoSlug) {
  const url = `repos/${repoSlug}/environments/${options.environment}/deployment-branch-policies`;
  const result = run('gh', ['api', url], { allowFailure: true });
  if (result.status !== 0) return null;
  try {
    const parsed = JSON.parse(result.stdout);
    return (
      (parsed.branch_policies ?? []).find((p) => p.name === options.tag && p.type === 'tag') ?? null
    );
  } catch {
    return null;
  }
}

function createTagPolicy(options, repoSlug) {
  const url = `repos/${repoSlug}/environments/${options.environment}/deployment-branch-policies`;
  const result = run('gh', [
    'api',
    '-X',
    'POST',
    url,
    '-f',
    `name=${options.tag}`,
    '-f',
    'type=tag',
  ]);
  note(`created exact tag policy ${options.tag}: ${result.stdout.slice(0, 200)}`);
}

function checkChangelog(options) {
  if (options.skipChangelogCheck) {
    note('changelog check skipped by flag');
    return;
  }
  const path = resolve(options.changelog);
  if (!existsSync(path)) {
    note(`no changelog at ${path}; check skipped`);
    return;
  }
  const text = readFileSync(path, 'utf8');
  if (!text.includes(`[${options.version}]`)) {
    fail(`${options.changelog} has no section for ${options.version}`);
  }
}

function runChecks(options, manifest) {
  if (options.skipChecks) {
    note('validation checks skipped by flag');
    return;
  }
  if (options.check.length > 0) {
    for (const command of options.check) {
      step(`check: ${command}`);
      const windows = process.platform === 'win32';
      run(windows ? 'cmd' : 'sh', [windows ? '/c' : '-c', command]);
    }
    return;
  }
  const hasCheck = Boolean(manifest.scripts?.check);
  step(hasCheck ? 'check: npm run check' : 'check: npm test');
  run('npm', hasCheck ? ['run', 'check'] : ['test']);
}

function gitStatusClean() {
  const status = run('git', ['status', '--porcelain'], { allowFailure: true });
  return status.status === 0 && status.stdout === '';
}

function currentBranch() {
  return run('git', ['rev-parse', '--abbrev-ref', 'HEAD']).stdout;
}

function tagCommit(tag) {
  const result = run('git', ['rev-parse', `${tag}^{commit}`], { allowFailure: true });
  return result.status === 0 ? result.stdout : '';
}

function printHelp() {
  console.log(`Usage: node scripts/publish-release.mjs --version <semver> [options]

Dry-run by default. --apply permits local mutations; --publish additionally
pushes the immutable tag and creates the GitHub release. npm and gh must
already be authenticated; no credentials are read or stored. Requires Node 18+
for fetch and a POSIX shell or cmd.exe for --check commands.

Options:
  --version <semver>          Target npm version (required unless --skip-prepare with existing tag)
  --tag <tag>                 Git tag (default: v<version>)
  --operator <name>           Named release operator (required for --publish)
  --package <name>            npm package name (default: package.json name)
  --repo <owner/repo>         GitHub repository (default: git origin)
  --environment <name>        Deployment environment (default: npm-release)
  --branch <name>             Branch to push (default: current branch)
  --notes-file <path>         Release notes body (default: .github/RELEASE_NOTES_v<version>.md)
  --changelog <path>          Changelog path (default: CHANGELOG.md)
  --package-json <path>       Manifest path (default: package.json)
  --lockfile <path>           Lockfile path (default: package-lock.json)
  --require-doc <path>        Repeat: file that must mention the target version
  --check <command>           Repeat: replacement validation command
  --commit <sha>              Pin the exact commit to publish (default: tag commit)
  --report <path>             Write a JSON evidence report
  --workflow-ref <ref>        Expected SLSA workflow ref (default: refs/tags/<tag>)
  --workflow-repository <url> Expected SLSA repository URL (default: GitHub origin)
  --workflow-path <path>      Expected SLSA workflow path
  --visibility-attempts <n>   Registry visibility polls (default: 40)
  --visibility-delay-ms <n>   Delay between polls (default: 15000)
  --release-title <title>     GitHub release title (default: tag)
  --apply                     Permit manifest bump, commit, tag and tag-policy creation
  --publish                   Push tag, wait for npm, verify and create GitHub release
  --skip-prepare              Publish from an existing local tag only
  --commit-all                Include all staged changes in the candidate commit
  --no-push-branch            Do not push the branch during --publish
  --push-all                  Push all branches rather than only the current branch
  --no-tag-policy             Do not create/check the exact tag policy
  --no-release                Do not create a GitHub release
  --no-provenance             Do not require SLSA provenance
  --skip-install-check        Skip clean install/signature verification
  --allow-published           Continue if the npm version already exists
  --skip-checks               Skip validation commands (not recommended)
  --skip-changelog-check      Skip changelog section check
  --help                      Show this help
`);
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }
  if (!options.version) fail('--version is required (or use --help)');
  if (!SEMVER.test(options.version)) fail(`invalid semantic version: ${options.version}`);
  options.tag = options.tag || `v${options.version}`;
  if (options.publish && !options.apply) fail('--publish requires --apply');
  if (options.publish && !options.operator) fail('--publish requires --operator <name>');
  if (!options.apply && options.publish) fail('dry-run cannot publish');

  const root = process.cwd();
  const manifestPath = resolve(root, options.packageJson);
  const lockPath = resolve(root, options.lockfile);
  if (!existsSync(lockPath)) fail(`missing lockfile: ${lockPath}`);
  const manifest = readJson(manifestPath);
  const packageName = options.package || manifest.name;
  if (!packageName) fail('package name is missing from package.json');
  const repoSlug = repoFromGit(options);
  const branch = options.branch || currentBranch();

  step('Context');
  note(`package: ${packageName}`);
  note(`version: ${options.version} (manifest ${manifest.version})`);
  note(`tag: ${options.tag}`);
  note(`repo: ${repoSlug}`);
  note(`branch: ${branch}`);
  note(
    `mode: ${options.apply ? (options.publish ? 'apply + publish' : 'apply (prepare only)') : 'dry-run'}`,
  );

  const registryExisting = run(
    'npm',
    ['view', `${packageName}@${options.version}`, 'version', '--prefer-online'],
    {
      allowFailure: true,
    },
  );
  if (registryExisting.status === 0 && !options.allowPublished) {
    fail(
      `${packageName}@${options.version} is already published; use --allow-published for post-publication checks`,
    );
  }
  const remoteTag = run('git', ['ls-remote', '--tags', 'origin', `refs/tags/${options.tag}`], {
    allowFailure: true,
  });
  if (remoteTag.status === 0 && remoteTag.stdout && !options.skipPrepare) {
    fail(`remote tag ${options.tag} already exists`);
  }
  checkChangelog(options);
  for (const path of options.requireDoc) {
    const target = resolve(path);
    if (!existsSync(target) || !readFileSync(target, 'utf8').includes(options.version)) {
      fail(`${path} does not authorize or mention ${options.version}`);
    }
  }
  if (options.apply && !options.skipPrepare && !gitStatusClean()) {
    fail('working tree is not clean; stage candidate files before running --apply');
  }
  if (options.publish && options.noRelease === false) {
    const notes = resolve(options.notesFile || `.github/RELEASE_NOTES_v${options.version}.md`);
    if (!existsSync(notes)) fail(`release notes file is required for --publish: ${notes}`);
  }

  let policy = null;
  if (options.tagPolicy) {
    policy = getTagPolicy(options, repoSlug);
    note(`exact tag policy: ${policy ? `present (id ${policy.id})` : 'missing'}`);
    if (!policy && options.apply) createTagPolicy(options, repoSlug);
    else if (!policy) note('would create exact tag policy with --apply');
  } else {
    note('exact tag policy check skipped by flag');
  }

  runChecks(options, manifest);

  if (options.apply && !options.skipPrepare) {
    step('Prepare candidate');
    if (manifest.version !== options.version) {
      run('npm', [
        'version',
        options.version,
        '--no-git-tag-version',
        '--ignore-scripts',
        '--no-audit',
        '--no-fund',
      ]);
      note(`bumped manifest and lockfile to ${options.version}`);
    } else {
      note(`manifest already declares ${options.version}; no bump needed`);
    }
    const staged = run('git', ['status', '--porcelain'], { allowFailure: true }).stdout;
    if (staged) {
      if (options.commitAll) {
        run('git', ['add', '-A']);
      } else {
        const manifestRelative = relative(root, manifestPath);
        const lockRelative = relative(root, lockPath);
        run('git', ['add', '--', manifestRelative, lockRelative]);
        const stagedPaths = run('git', ['diff', '--cached', '--name-only'])
          .stdout.split('\n')
          .map((line) => line.trim())
          .filter(Boolean);
        const allowed = new Set([manifestRelative, lockRelative]);
        const unrelated = stagedPaths.filter((path) => !allowed.has(path));
        if (unrelated.length > 0) {
          fail(`unrelated staged files: ${unrelated.join(', ')}; use --commit-all to include them`);
        }
      }
      const message = `chore(release): prepare ${options.version} candidate`;
      run('git', ['commit', '-m', message]);
      note(`candidate commit: ${run('git', ['rev-parse', 'HEAD']).stdout}`);
    } else {
      note('no changes to commit');
    }
    if (!tagCommit(options.tag)) {
      run('git', ['tag', '-a', options.tag, '-m', `Release ${options.version}`]);
    }
    const head = run('git', ['rev-parse', 'HEAD']).stdout;
    const tagged = tagCommit(options.tag);
    if (head !== tagged) fail(`tag ${options.tag} does not point at HEAD (${tagged} != ${head})`);
    note(`local tag ${options.tag} -> ${tagged}`);
    note('preparation complete; stop here before the publication trigger');
  } else if (!options.skipPrepare) {
    step('Dry-run plan');
    const policyPlan = options.tagPolicy ? ' and ensure exact tag policy' : '';
    note(`would bump manifest/lockfile, commit and tag${policyPlan} with --apply`);
  }

  if (!options.publish) {
    step('Done (no publication)');
    return;
  }

  step('Publish');
  const expectedCommit = options.commit || tagCommit(options.tag);
  if (!expectedCommit) fail(`tag ${options.tag} does not exist locally`);
  if (options.commit && tagCommit(options.tag) !== options.commit) {
    fail(`tag ${options.tag} points at ${tagCommit(options.tag)}, expected ${options.commit}`);
  }
  if (options.pushBranch) {
    run('git', options.pushAll ? ['push', '--all', 'origin'] : ['push', 'origin', branch]);
  }
  run('git', ['push', 'origin', options.tag]);
  note(`pushed ${options.tag}; publication triggered`);

  const attempt = await waitForVisibility(
    packageName,
    options.version,
    options.visibilityAttempts,
    options.visibilityDelayMs,
  );
  if (!attempt) fail(`${packageName}@${options.version} did not become visible on npm`);
  note(`registry visible after ${attempt} attempt(s)`);

  const registry = JSON.parse(
    run('npm', ['view', `${packageName}@${options.version}`, '--json', '--prefer-online']).stdout,
  );
  if (registry.gitHead && registry.gitHead !== expectedCommit) {
    fail(`registry gitHead ${registry.gitHead} != published commit ${expectedCommit}`);
  }
  const tempRoot = mkdtempSync(join(tmpdir(), 'release-driver-'));
  const digests = verifyPublishedTarball(packageName, options.version, registry, tempRoot);
  note(`tarball shasum ${digests.shasum}`);
  note(`tarball integrity ${digests.integrity}`);

  if (!options.skipInstallCheck) {
    const installDir = join(tempRoot, 'install');
    run('npm', [
      'install',
      `${packageName}@${options.version}`,
      '--prefix',
      installDir,
      '--ignore-scripts',
      '--no-audit',
      '--no-fund',
    ]);
    const signatures = run('npm', ['audit', 'signatures', '--include-attestations'], {
      cwd: installDir,
    });
    note(signatures.stdout.split('\n').filter(Boolean).slice(-3).join(' | '));
  }

  const provenance = await verifyProvenance(
    packageName,
    options.version,
    digests.integrity,
    options,
    repoSlug,
  );
  note(`provenance: ${provenance.checked ? 'verified' : 'not required'}`);

  if (!options.noRelease) {
    const notes = resolve(options.notesFile || `.github/RELEASE_NOTES_v${options.version}.md`);
    const existing = run('gh', ['release', 'view', options.tag], { allowFailure: true });
    if (existing.status === 0) {
      note(`GitHub release ${options.tag} already exists`);
    } else {
      run('gh', [
        'release',
        'create',
        options.tag,
        '--title',
        options.releaseTitle || options.tag,
        '--notes-file',
        notes,
      ]);
      note(`created GitHub release ${options.tag}`);
    }
  }

  if (options.report) {
    const reportPath = resolve(options.report);
    writeFileSync(
      reportPath,
      `${JSON.stringify(
        {
          package: packageName,
          version: options.version,
          tag: options.tag,
          commit: expectedCommit,
          operator: options.operator,
          workflowRun: 'see GitHub Actions for the tag push',
          registry: {
            latest: JSON.parse(
              run('npm', ['view', packageName, 'dist-tags.latest', '--json', '--prefer-online'])
                .stdout,
            ),
            gitHead: registry.gitHead ?? null,
            shasum: digests.shasum,
            integrity: digests.integrity,
            fileCount: registry.dist?.fileCount ?? null,
          },
          provenance,
        },
        null,
        2,
      )}\n`,
      'utf8',
    );
    note(`wrote evidence report: ${reportPath}`);
  }

  rmSync(tempRoot, { recursive: true, force: true });
  step('Publication complete');
}

await main();
