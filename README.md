# Workspace - Order (v1.6.0)

Offline jewellery CAD order tracker. Works as a PWA, all data stays on the device.

## Put it on GitHub Pages
1. Upload `index.html`, `manifest.json`, `sw.js` to the root of a repo.
2. Settings > Pages > choose the branch > Save.
3. Open the link once online. After that it works offline. Use "Install" in the browser menu.

## Updating
Replace the files and refresh twice. Version is shown in the app: Settings (the ••• button) > bottom.
For a new release change `VER` in `index.html` and the cache name in `sw.js`.

## Changelog
### 1.6.0
- Backup reminder every 7 days, one-tap share to Google Drive, storage protection request
### 1.5.0
- Price for delivered orders, shown only for delivered orders
- Share an order: choose photos / videos and size, weight, metal, notes
- Party-wise PDF bill from the Parties tab, with selectable orders and editable amounts
### 1.4.0
- Brighter violet to raspberry look, white order cards, colour dashboard tiles and a status ring chart
### 1.3.0
- Flat blush and berry theme; + button docked in the bottom bar
- Delivered status and Delivered tab, with the delivery date
- New dashboard: summary tiles, pipeline, due list, party / category / metal tables with weight totals
- Tapping a status now goes Order > In Progress > Completed > Delivered
### 1.2.0
- Reddish-purple theme and a compact header, search row and bottom bar
- Moving an order to another party gives it that party's next free number; the old party gets the number back if it was its last one
- Overdue and Total active dashboard tiles now open the matching list
- Fixed: old version could stay cached after an update; date was one day behind between 12:00 and 5:30 am in India; Undo after an edit could overwrite the edit; invalid backup files are now rejected without changing data
### 1.1.1
- Order numbers have no leading zeros (D1, D2). Existing D01 numbers are converted once. Digits can be changed in Settings.
- Photo capsule now shows only weight and size ("3.5 gm · Size 14"); category moved to the text below the card
### 1.1.0
- Minimal card tags, order-number capsule, compact party capsule, tap-to-cycle status with Undo, clean full-screen viewer
### 1.0.0
- Party-wise numbering, swipeable cards, detail screen, Parties tab, dashboard, filters, backup/restore
