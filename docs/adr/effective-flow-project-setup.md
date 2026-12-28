# Effective Flow project setup

## Status

Active

## Context

This ADR holds the tracked Effective Flow configuration of this branch. `.effective-flow/` is private
runtime state and ignored by Git.

## Configuration

| Key                                  | Value                         |
| ------------------------------------ | ----------------------------- |
| structure.version                    | 2                             |
| structure.initialization             | greenfield                    |
| language.project                     | en                            |
| language.source                      | en                            |
| language.documentation.user          | en                            |
| language.documentation.technical     | en                            |
| language.workflow                    | en                            |
| language.forge                       | en                            |
| language.git                         | en                            |
| plan.dir                             | docs/plan                     |
| concept.dir                          | docs/concept                  |
| review.profile                       | focused                       |
| review.autoConfirmScope              | true                          |
| delivery.baseBranch                  | origin/ef-wp6-acceptance-base |
| delivery.branchPrefix                | effective-flow                |
| delivery.completion                  | pr                            |
| delivery.prReview                    | off                           |
| worktree.enabled                     | true                          |
| worktree.setup                       | none                          |
| tracker.mode                         | remote                        |
| tracker.remoteToolOverride           | auto                          |
| mergeGate.completion                 | report                        |
| validation.capacityWaitBudgetMinutes | 10                            |
