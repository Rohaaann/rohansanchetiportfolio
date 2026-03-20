# npm install troubleshooting

You hit **ECONNRESET** (network) and **EPERM** (permission/cleanup). Try these in order.

---

## 1. Fix the EPERM / OneDrive issue (most important)

The error about `node_modules\@next\swc-win32-x64-msvc` often happens when:

- **OneDrive** is syncing the folder and locking files.
- Another app (IDE, terminal, antivirus) is using files in the project.

**Options:**

- **Option A – Recommended:** Copy the project to a **local folder outside OneDrive**, then run `npm install` there.
  ```
  Example: C:\dev\Rohan_Sancheti_website
  ```
  Copy everything (except `node_modules` if it exists) into that folder, open terminal there, and run:
  ```bash
  npm install
  npm run dev
  ```

- **Option B:** Pause OneDrive sync for this folder, delete `node_modules` if it exists, then run `npm install` again.

- **Option C:** Close all terminals and IDEs that have this folder open, then run `npm install` again.

---

## 2. Fix the ECONNRESET (network) issue

**First:** Try again (often temporary):

```bash
npm cache clean --force
npm install
```

**If you're on corporate VPN/proxy:** Set npm proxy (replace with your company proxy):

```bash
npm config set proxy http://your-proxy:port
npm config set https-proxy http://your-proxy:port
```

Then:

```bash
npm install
```

**If installs are slow/unstable:** The project includes an `.npmrc` with longer timeouts. If it still fails, you can increase further:

```bash
npm config set fetch-timeout 300000
npm config set fetch-retries 5
npm install
```

---

## 3. Deprecation warnings (optional)

Messages about `inflight`, `rimraf`, `glob`, `eslint` are **warnings** from dependencies. They don’t stop the app. After `npm install` succeeds, you can run:

```bash
npm run dev
```

and use the site. Updating Next.js/ESLint later will reduce those warnings.

---

## Quick checklist

1. Move project to a path **outside OneDrive** (e.g. `C:\dev\Rohan_Sancheti_website`) and run `npm install` there, **or** pause OneDrive and retry in the same folder.
2. Run `npm cache clean --force` then `npm install`.
3. If behind corporate proxy, set `proxy` and `https-proxy` with `npm config` then run `npm install` again.

After a successful `npm install`, run `npm run dev` and open http://localhost:3000.
