import fcntl
import os
import runpy
import tarfile
import tempfile
import unittest
from pathlib import Path


retention = runpy.run_path(Path(__file__).resolve().parents[1] / 'deploy/retain-code-release.py')
publish = retention['publish']


class CodeRetention(unittest.TestCase):
    code = ('_server/mcp-core.mjs', '_server/mcp-server.mjs', '_ops/report.mjs',
            '_ops/lib/rank.mjs', '_assets/index.js', '_assets/index.css', 'widget/v1/compatair-widget.js')

    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name).resolve() / 'production'
        self.home = self.root.parent / 'home'
        self.home.mkdir()
        self.store = self.home / retention['STORE_NAME']

    def activate(self, letter):
        commit = letter * 40
        release = self.root / 'releases' / commit
        for name in (*self.code, '_server/catalog.sqlite', '_ops/watch.mjs', '_ops/l0gwatch.mjs',
                     '_ops/borg.mjs', '_ops/waf.mjs', 'data/source.json', 'index.html'):
            path = release / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(name)
        (self.root / 'current').unlink(missing_ok=True)
        (self.root / 'current').symlink_to(release, target_is_directory=True)
        (self.root / 'DEPLOYED_SHA').write_text(commit + '\n')
        return commit, release

    def versions(self):
        return sorted(self.store.glob('code-*.tar.gz'))

    def test_records_only_code_after_active_marker_and_leaves_catalog_untouched(self):
        commit, release = self.activate('a')
        catalog = release / '_server/catalog.sqlite'
        catalog.chmod(0)
        original = catalog.stat()
        self.assertEqual(publish(self.root, self.home, commit), 1)
        with tarfile.open(self.versions()[0]) as archive:
            self.assertCountEqual(archive.getnames(), self.code)
            self.assertEqual(archive.extractfile('_assets/index.js').read(), b'_assets/index.js')
        self.assertEqual(catalog.stat(), original)
        self.assertEqual(self.store.stat().st_mode & 0o777, 0o700)

    def test_prunes_oldest_distinct_commit_and_redeploy_promotes_existing_commit(self):
        for letter in 'abcad':
            commit, _ = self.activate(letter)
            publish(self.root, self.home, commit)
        self.assertEqual([path.name[18] for path in self.versions()], list('cad'))

    def test_rejects_stale_sha_and_leaves_existing_versions(self):
        commit, _ = self.activate('a')
        publish(self.root, self.home, commit)
        previous = self.versions()
        self.activate('b')
        with self.assertRaisesRegex(ValueError, 'no longer active'):
            publish(self.root, self.home, commit)
        self.assertEqual(self.versions(), previous)

    def test_rejects_a_database_disguised_as_code_without_pruning(self):
        commit, _ = self.activate('a')
        publish(self.root, self.home, commit)
        previous = self.versions()
        commit, release = self.activate('b')
        (release / '_server/forged.mjs').write_bytes(b'SQLite format 3\0remaining data')
        with self.assertRaisesRegex(ValueError, 'Database signature'):
            publish(self.root, self.home, commit)
        self.assertEqual(self.versions(), previous)

    def test_rejects_code_symlinks_and_store_symlinks(self):
        commit, release = self.activate('a')
        (release / '_assets/forged.js').symlink_to(release / '_server/catalog.sqlite')
        with self.assertRaises(OSError):
            publish(self.root, self.home, commit)
        self.assertEqual(self.versions(), [])
        self.store.rename(self.home / 'elsewhere')
        self.store.symlink_to(self.home / 'elsewhere')
        with self.assertRaises(OSError):
            publish(self.root, self.home, commit)

    def test_interrupted_scratch_is_recovered_and_lock_contention_is_safe(self):
        commit, _ = self.activate('a')
        publish(self.root, self.home, commit)
        scratch = self.store / retention['SCRATCH']
        scratch.touch(mode=0o600)
        with (self.store / '.lock').open('rb') as lock:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            with self.assertRaises(BlockingIOError):
                publish(self.root, self.home, commit)
        self.assertTrue(scratch.exists())
        self.assertEqual(publish(self.root, self.home, commit), 1)
        self.assertFalse(scratch.exists())


if __name__ == '__main__':
    unittest.main()
