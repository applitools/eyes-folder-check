# eyes-folder-check

Runs a visual test in Eyes for every image in a folder

## What it does

Point it at a folder of screenshots and each image becomes a visual test in Eyes, compared with its baseline. Use it for images that come out of a build, an export or a design tool, with no test code to write.

## Install

Requires Node.js 20 or later.

```
npm install -g https://github.com/applitools/eyes-folder-check/releases/latest/download/eyes-folder-check.tgz
```

## Use

See what would be processed, without sending anything:

```
eyes-folder-check --folder ./files --dry-run
```

Run it:

```
eyes-folder-check --folder ./files
```

| Flag | What it does |
|------|--------------|
| `--folder <path>` | Folder to process (required) |
| `--recursive` | Include subfolders |
| `--ext .png,.jpg` | File types to pick up (default: .png, .jpg, .jpeg) |
| `--dry-run` | List the files and stop |

## Configuration

| Variable | Required | What it is |
|----------|----------|------------|
| `APPLITOOLS_API_KEY` | yes | Your Applitools API key |
| `APPLITOOLS_SERVER_URL` | no | Your Eyes server. Default `https://eyesapi.applitools.com` |

## Webhook mode

Run `eyes-folder-check --serve` on a machine your CI can reach. After each build, have CI call:

```
curl -X POST "http://build-box:8080/hooks/check?folder=./screenshots"
```

The folder is checked in the background. No setup needed.

## Data and safety

- **Reads from your machine:** the image files in the folder you pass, and nothing else
- **Sends to Applitools:** each image, with its test name
- **Sent anywhere else:** nothing

## Support

Support level: **maintained**. Owner: Chris Allulis. Backup: Alex Man. Ticket: FDE-64.

This is a Forward Deployed Engineering deliverable, not part of the Applitools product.

## Develop

```
npm install
npm run check     # type check, tests, build and FDE gates: what CI runs
```

`npm test` needs no Applitools account: tests in `*.live.test.ts` are skipped when no key is set. To run them against your own account, set the key first, then run `npm test`:

```
export APPLITOOLS_API_KEY=your-key        # macOS / Linux
$env:APPLITOOLS_API_KEY="your-key"        # Windows PowerShell
```

Set `APPLITOOLS_SERVER_URL` too if your account is not on the public cloud.

There are no live tests yet.
