# GitHub Push to Keevora/kee-prod Progress

## Plan: Make root monorepo (Keevora-repo/ frontend + keevora-backend/), create blackboxai/ branch, push & PR

### Steps:
- [x] 1. Fix GH CLI auth: \`gh auth login\` (running interactively - complete GitHub.com, browser auth)
- [x] 2. Create root .gitignore ✓
- [ ] 3. \`git init\` 
- [ ] 4. \`git checkout -b blackboxai/monorepo-setup\`
- [ ] 5. \`git add .\` 
- [ ] 6. \`git commit -m "feat: initial monorepo with frontend (Keevora-repo/) + backend (keevora-backend/)"\`
- [ ] 7. \`git remote add origin https://github.com/Keevora/kee-prod.git\`
- [ ] 8. \`git push -u origin blackboxai/monorepo-setup\`
- [ ] 9. \`gh pr create --title "feat: add monorepo structure feat(frontend): from Keevora/Keevora backend: keevora-backend project" --body "Monorepo setup preserving Keevora-repo git history if possible. Ignores node_modules/DB copies." \`
- [ ] 10. Close PR or merge & cleanup

**Next:** Complete \`gh auth login\` in running terminal, then \`git init\`.
**Notes:** .gitignore excludes keevora-prod/ duplicate, DBs, node_modules. Keevora-repo has its own .git (will be included).

