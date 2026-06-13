---
name: git-info
description: アクティブなワークスペースにかかわるGit情報を取得するカスタムスキル
---

# AI Agent Skills: Git Workspace Information

This document defines the custom skills and execution capabilities for the AI Assistant within this workspace. The assistant must use these skills to gather contextual Git information when requested by the user or when needed to understand the current development context.

## 1. Get Active Workspace Branches

### Description
Retrieves a list of all local and remote branches available in the current active Git workspace, indicating which branch is currently checked out.

### Trigger Phrases (Intent Detection)
The assistant should execute or reference this skill when the user asks questions such as:
- "現在のブランチ一覧を見せて"
- "いまどんなブランチがある？"
- "Show me the list of active branches in this workspace."
- "What branches are available?"
- "リモートブランチの一覧を確認して"

### Execution Mechanism & Commands
To fulfill this skill, the assistant should execute the following underlying terminal commands within the workspace root:

1. **Current and Local Branches:**
   ```bash
   git branch -a
   ```