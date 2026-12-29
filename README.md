# Playwright

## Git command reference

The following commands were used to inspect this repository, reconcile its local and remote histories, and push `main` to GitHub.

### Check repository state

| Command | Use |
| --- | --- |
| `git status --short --branch` | Show the current branch and a concise list of modified or untracked files. |
| `git status -sb` | Show the current branch, its upstream tracking state, and a short change summary. |
| `git remote -v` | List configured remotes and their fetch and push URLs. |
| `git branch -vv` | List local branches and show their upstream branches and latest commits. |
| `git branch -avv` | List local and remote-tracking branches with their latest commits. |

### Review history and differences

| Command | Use |
| --- | --- |
| `git log --oneline --decorate -5` | Show the five latest commits in compact form, including branch and tag labels. |
| `git log --oneline --decorate --graph --all -8` | Draw a compact graph of recent commits across all local and remote-tracking branches. |
| `git diff -- tests/movie-name.spec.ts` | Show uncommitted changes in the specified file. Replace the path to inspect another file. |
| `git diff --stat` | Summarize the size of uncommitted changes. |
| `git diff --stat origin/main..main` | Summarize file changes between the remote-tracking `main` and local `main` branches. |
| `git diff --name-status origin/main..main` | List files that differ between those branches and their change types. |
| `git merge-base main origin/main` | Find the common ancestor of the two branches; no result means they have no shared commit history. |

### Synchronize and publish

| Command | Use |
| --- | --- |
| `git fetch origin` | Download remote refs and objects without changing the current branch or working files. |
| `git merge --no-edit --allow-unrelated-histories origin/main` | Merge the remote `main` into the current branch and allow histories with no shared ancestor. Use this only when intentionally preserving both histories. `--no-edit` accepts the generated merge message. |
| `git push -u origin main` | Push local `main` to `origin` and set it as the upstream, so later pushes can use `git push`. |

Review `git status` and `git diff` before committing or publishing. A push includes commits, not uncommitted working-tree changes.