# Add or change a page

Each page is one file in `src/js/pages/` that calls `PAGES.push({...})`.

```js
PAGES.push({
  id: 'myPage',                 // also the Firestore dataset id
  grp: 'Menu group name',       // menu heading
  nav: 'Menu label',
  title: 'Page title',
  sub: 'One line under the title',
  filters: ['Province', 'Year'],// filter drop-downs (columns of the data)
  gen: genMyPage,               // returns the starting records (sample data)
  cols: [{k:'Province'}, {k:'Year'}, num('Amount')],   // table, export and upload columns
  render(h, rows, ctx) {        // draw KPIs, charts and tables into h
    h.innerHTML = `<div class="kpis">${kpi('Rows', rows.length)}</div>${panel('Records','','t1')}`;
    table($('#t1', h), this.cols, rows, {size: 10});
    return [['Rows', rows.length]];                    // figures used by Share by email
  }
});
```

Then:

1. Add `<script src="src/js/pages/11-my-page.js"></script>` to `index.html`, before `src/js/app/state.js`.
2. Add the page to `META` in `src/js/app/state.js`: `myPage:['icon','#color']`.
3. Add the page id to `docs/ROLES-AND-DATA.md` if you want it listed.

Helpers: `kpi`, `panel`, `table`, `barChart`, `lineChart`, `donut`, `geo` (province map), `fmt`, `esc`.
