/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Pedigree Working Bench Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-bench`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-bench',
  version: '0.1.0-alpha.1',
  moduleId: 'bench',
  kind: 'route-cluster',
  title: 'Pedigree Working Bench Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@app/ModuleHider',
    '@engine/primitives/weightUnits',
    '@utils/lazyRoute',
    '@utils/useAccessibleDialog',
    '@utils/useActionNotice',
    '@utils/useAsyncSubmitLock',
  ]),
  sourceFileCount: 13,
  sourceFiles: Object.freeze([
    'src/components/BenchScreen.tsx',
    'src/components/BenchTreatmentPresetChips.tsx',
    'src/components/bench/BenchEmptyQueue.tsx',
    'src/components/bench/BenchEntryCard.tsx',
    'src/components/bench/BenchHeaderSection.tsx',
    'src/components/bench/BenchQueueList.tsx',
    'src/components/bench/BenchQuickAddModal.tsx',
    'src/components/bench/benchClasses.ts',
    'src/components/bench/benchHelpers.ts',
    'src/components/routes/bench.tsx',
    'src/domain/bench.ts',
    'src/domain/benchSession.ts',
    'src/hooks/workspaceStore/benchEntryRevert.ts',
  ]),
});
