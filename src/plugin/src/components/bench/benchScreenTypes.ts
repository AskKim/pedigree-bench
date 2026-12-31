/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import type { ActiveSpeciesData } from '../../hooks/workspaceStore/storeFacades';
import type { WorkspaceSettings } from '@askkim/pedigree-host/domain/models';
import type { BenchBatchEntryDraft } from '../../domain/bench';
import type { BenchCommitUndoToken, BenchRevertResult } from '../../hooks/workspaceStore/useCareLogActions';
import type { AnimalSaveDraft } from '@askkim/pedigree-host/domain/animalConflicts';

export interface BenchScreenProps {
  activeData: ActiveSpeciesData;
  settings: WorkspaceSettings;
  onCommitEntry: (
    draft: BenchBatchEntryDraft
  ) => Promise<{
    ok: boolean;
    animalId: string;
    summary: string[];
    reason?: string;
    undoToken?: BenchCommitUndoToken;
  }>;
  onRevertEntry?: (token: BenchCommitUndoToken) => Promise<BenchRevertResult>;
  onOpenAnimal: (animalId: string) => void;
  onOpenPedigree?: (animalId: string) => void;
  onQuickAddAnimal?: (draft: AnimalSaveDraft) => Promise<string | null>;
  onArchiveAnimal?: (animalId: string) => Promise<void>;
  onBackToHub: () => void;
}
