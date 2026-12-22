# Changelog

All notable changes to FusionCharts are recorded here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

For upgrade guidance and changed behaviour, see
[Version History](https://www.fusioncharts.com/dev/upgrading/change-log) on the developer site.

## [Unreleased]

## [4.3.0] - 2026-12-22

### Security

- Upgrade DOMPurify from 3.4.16 to 3.5.0, clearing advisories reported against the version bundled
  in 4.2.3. DOMPurify is compiled into `fusioncharts.js`, so upgrading this package is the only way
  to pick the fix up. ([SUPPORT-2535])

### Added

- `nova-light` and `nova-dark` themes, opt-in. They ship in the npm package (`themes/` and
  `themes/es/`, with type definitions), the download packages and the CDN, like the other themes.
  Apply one with `theme: 'nova-light'` or `theme: 'nova-dark'`. ([SUPPORT-2535])
- Theme `nova` with the chart attribute `colorScheme` (`'light'` or `'dark'`): `nova` uses
  `nova-light` or `nova-dark` by the chart's `colorScheme`, and
  `chart.setChartAttribute('colorScheme', 'dark')` switches a live chart without creating it again.
  Without `colorScheme`, or with a value that has no theme of its own, `nova` uses `nova-light`; the
  second logs a warning. A theme name that is registered, such as `nova-dark` or `fusion`, does not
  change with `colorScheme`. Load both Nova theme files to switch. The same rule serves any theme
  pair registered as `<name>-light` and `<name>-dark`: theme `<name>` picks one by `colorScheme`.
  ([SUPPORT-2535])
- FusionTime style options. Each is off until set, so charts that do not set it render as before.
  ([SUPPORT-2535])
  - Chart attribute `borderRadius`, as for the other charts.
  - `xAxis.style.line`: the x-axis line along the bottom of the plot.
  - `navigator.window.style['mask-outside']`: the navigator area left and right of the selected
    window, for example a fill that dims it.
  - `navigator.plotConfig`: the same shape as `plotConfig`, for the series drawn in the navigator
    only; its values win over `plotConfig` there, for example a lighter preview with
    `generic.style.plot['stroke-opacity']`. A style set on the series itself (`yAxis[].plot.style`)
    still applies in the navigator and wins over both. Keys follow the type the navigator draws: a
    column series is drawn as a line, or as an area when an axis has several column series.
  - `tooltip.style.label` and `tooltip.style.value`: the series label and the value in each tooltip
    row.
  - `extensions.standardRangeSelector.style['button-underline']`: the line under the active range
    button.
  - `filter: 'brightness(N%)'` in any style is drawn as an SVG filter, so it works in every browser,
    for example a brighter hover with `plot:hover`.
  - `plotConfig.candlestick.style.volume.fill`: one colour for the volume of a candlestick chart,
    in place of its palette colour, in the plot, the navigator, the legend and the tooltip. The
    volume is each column series on a y-axis without a candlestick, in a chart with one; a chart
    split by a series column has none. Every other series keeps its colour; a series of the same
    measure elsewhere in the chart shares the volume colour, as series of one measure share a colour. Set by a theme, it gives
    way to the chart's own `paletteColors`; a volume column with its own `paletteColor` in the data
    schema keeps it.
  - `navigator.scrollbar.height` and `navigator.xAxis.style`: the navigator scroll bar height and
    the navigator x-axis labels.
  - `tooltip.style.series`, `tooltip.style['total-label']` and `tooltip.style['total-value']`: the
    series name line and the Total row of the tooltip.
  - `tooltip.style.dimmed`: the tooltip rows of the other series, for example faded.
  - `crossline.style['vertical-band']`: a band over the hovered category.
  - `plotConfig.candlestick.style['bull-wick']` and `['bear-wick']`: the wick `stroke-opacity`.
  - `yAxis[].titleMaxLines`: a y-axis title wraps to that many lines, and the axis keeps room for
    them, so the title does not overlap the labels. Unset or 1: one line.
- Chart attribute `legendItemGap`: the space in px from the end of one legend label to the next
  item's icon area, for every chart with a legend, FusionTime included. It is measured for the legend's
  own icon size; an item icon width set with `legendsymbolstyle` is not counted. The legend's width
  leaves the gap out after the last item, so a centred legend stays centred on its items; a legend
  caption keeps the width it needs. Unset, the legend keeps its default spacing and width.
  ([SUPPORT-2535])
- Legend layout attributes, for every chart with a legend. Each is off until set. ([SUPPORT-2535])
  - `legendItemFlow: 1`: a legend at the top or bottom, without `legendNumRows` or
    `legendNumColumns`, places items row by row with the exact `legendItemGap`.
  - `legendIconTextGap`: the space in px from the visible edge of a legend icon to its label.
  - `legendRowAlignment: 'center'`: with `legendItemFlow`, centres each row. Default `'left'`.
  - `legendItemBgAlpha` (box and whisker): the alpha of the tint behind each legend item. Default 20.
- Tooltip attributes, for every FusionCharts chart. Each is off until set, so the tooltip looks as
  before. ([SUPPORT-2535])
  - `toolTipPaddingX` and `toolTipPaddingY`: the padding in px left and right, and top and bottom.
    `toolTipPadding` also takes 2 to 4 numbers in CSS order, for example `'4 8'`.
  - `toolTipShadowColor`, `toolTipShadowAlpha`, `toolTipShadowBlur`, `toolTipShadowXOffset` and
    `toolTipShadowYOffset`: the tooltip shadow. A part that is not set keeps today's value
    (`#404040`, alpha 40, blur 3, offset 1). `showToolTipShadow` still turns the shadow on.
  - `toolTipTitleFontSize`, `toolTipTitleFontWeight`, `toolTipLabelFontSize`,
    `toolTipLabelFontWeight`, `toolTipLabelColor`, `toolTipValueFontSize`, `toolTipValueFontWeight`
    and `toolTipValueColor`: the title, the series label and the value in the tooltip. The chart adds
    one `<style>` element with the page's CSP nonce, or the chart's `nonce` attribute when the page
    has no CSP `<meta>` tag.
  - `showErrorBarToolTip: 1` (`errorbar2d`): shows the plot tooltip while the crossline is on.
- Chart attribute `plotHoverBrightness` (a percent, for example `108`): a hovered plot that has no
  hover colour of its own shows its fill at that brightness, each colour channel scaled as CSS
  `brightness()` does. Column, bar, pie, doughnut, funnel, pyramid, heatmap, multi-level pie, radial
  bar, treemap, sunburst, waterfall, box and whisker, pareto and bubble charts. A hover colour set by
  the user keeps its place, and `showHoverEffect: 0` turns hover off. Unset, charts hover as before.
  ([SUPPORT-2535])
- Numeric font weights (100 to 900, or a weight name): `captionFontWeight`, `subCaptionFontWeight`,
  `axisNameFontWeight`, `labelFontWeight`, `legendItemFontWeight` and `legendCaptionFontWeight`. A
  `*FontBold` attribute that disagrees with the weight wins. Unset, text is bold or normal as before.
  ([SUPPORT-2535])
- Chart attribute `trendValuesOutsideLabels: 1` (dual y-axis charts): trend values move clear of the
  axis labels. ([SUPPORT-2535])
- No-data message: `dataEmptyMessageFontBold` and `dataEmptyMessageShowBackground` (a card behind
  the message); `dataEmptyMessageOnEmptySeries: 1` shows the message when every series is empty,
  and marks the chart as not ready. Charts with annotations and drag node charts are left out of the
  last one. Each is off until set. ([SUPPORT-2535])
- `crossLineIn3D: 1` and `crossLineInRealtime: 1`, with `drawCrossLine: 1`: the crossline on the 3D
  column, bar, pareto and combination charts and on the real-time charts, which skip it otherwise.
  ([SUPPORT-2535])
- Doughnut: `doughnutHoleBorderThickness`, `doughnutHoleBorderColor` and `doughnutHoleBorderAlpha`
  draw a border on the hole only, on Doughnut 2D and 3D. `centerLabelLeadMacros: 1` adds the
  macros `$leadPercent`, `$leadValue` and `$leadLabel` (the largest slice) for the centre label at
  rest. `showCenterLabel3D: 1` draws the centre label on Doughnut 3D. Each is off until set.
  ([SUPPORT-2535])
- Colour attributes. Each is off until set, so the chart keeps its colours. ([SUPPORT-2535])
  - `usePaletteForChildren: 1` (treemap, sunburst): each child takes the next palette colour, kept on
    drill down. `cyclePaletteColors: 1` (radial bar): items past the end of the palette start it
    again. A `color` set on an item wins.
  - `sumColor` and `sumHoverColor` (`waterfall2d`): the sum column.
  - `vPlotFillColor`, `vPlotFillAlpha`, `wickAlpha` and `wickColorSource` (`'border'` or `'fill'`)
    (`candlestick`): the volume plot and the wicks.
  - `canvasBaseFlat: 1` (3D charts): the base slab and cube faces in one flat colour.
  - `highLowBracketColor` (`sparkline`): the high and low brackets.
  - `checkBoxBgColor`, `checkBoxBorderColor`, `checkBoxCheckColor`, `checkBoxBorderThickness` and
    `checkBoxRadius` (`multiaxisline`): the axis check boxes.
- LED gauges: `useFlatGaugeFill: 1` draws each range in one flat colour, at rest and on hover;
  `ledUnlitColor` and `ledUnlitAlpha` (default 50) colour the unlit LEDs; `ledGapColor` colours the
  gaps between LEDs. Each is off until set. ([SUPPORT-2535])
- Toolbar and scroll bar colours: `toolbarColorsInAllStates: 1` (the user's toolbar colours win
  over the state presets), `toolbarButtonHoverBorderColor`, `toolbarSymbolHoverColor`,
  `toolbarDisabledAlpha`, and `scrollTrackColor`, `scrollThumbColor`, `scrollTrackBorderColor` and
  `scrollThumbBorderColor`, which win over `scrollColor` (legend scroll colours still win over
  them). Each is off until set. ([SUPPORT-2535])
- Maps: chart attribute `plotHoverBrightness` (a percent, for example `110`): a hovered region shows
  its own fill at that brightness, each region in its own colour. A hover colour set with
  `hoverColor`, `hoverFillColor` or `entityFillHoverColor` on the chart, or `fillHoverColor` on a
  region, keeps its place; a hover alpha set on the chart is kept, and a fill written as a colour name
  takes the default hover colour. Unset, maps hover as before. ([SUPPORT-2535])
- Cylinder gauge: chart attribute `useFlatGaugeFill: 1` draws a flat gauge: the fluid side in the fill
  colour, the level surface 8 points lighter in HSL lightness, the glass in `cylGlassColor`, no
  gradients or base rims. Without `cylRadius`, the tank is at most 2/7 of the chart width and at least
  1.7 times as tall as it is wide. The container
  outline (both sides, the front of the base and the rim) takes `gaugeBorderColor`, `gaugeBorderAlpha`
  and `gaugeBorderThickness`; `showGaugeBorder: 0` leaves it out. While the level is below the rim, the
  lid is the glass one step toward the value colour. With tick marks on, a small triangle in the value
  colour marks the level on the scale side, in the gap before the tick marks (`tickMarkDistance`) and
  clear of them; it narrows in a small gap and is left out when there is no room. Unset or 0, the cylinder renders as before. ([SUPPORT-2535])
- Cylinder gauge: chart attribute `plotHoverBrightness` (a percent, for example `108`): the hovered
  fluid shows its own fill at that brightness, each colour channel scaled as CSS `brightness()` does;
  with `useFlatGaugeFill: 1` the level surface too. A hover colour set with `plotFillHoverColor` or
  `cylFillHoverColor` keeps its place, `showHoverEffect: 0` turns hover off, and a fill written as a
  colour name keeps the default hover. Unset, the cylinder hovers as before. ([SUPPORT-2535])
- Thermometer gauge: chart attribute `useFlatGaugeFill: 1` draws a flat gauge, as the cylinder: the
  mercury in the fill colour as set (not darkened), tube and bulb as one shape in `thmGlassColor` inside
  the outline (`gaugeBorderColor`, `gaugeBorderAlpha`, `gaugeBorderThickness`; `showGaugeBorder: 0`
  leaves it out), no lighting. The tube is 40/42 of the bulb radius wide with a round top, and the
  mercury sits 5px inside the glass. Without `thmBulbRadius` the bulb scales with the chart, radius 42
  in a 700 x 590 chart; a set `thmBulbRadius` stays as set. Either gives way when the chart is too narrow
  or too short for it, so the tube keeps its shortest length and the value stays in the chart.
  `canvasBgColor` and `canvasBgAlpha`, which the thermometer did not draw, colour the empty channel
  inside the tube; unset, the glass shows. With tick marks on, a small
  triangle in the value colour marks the level, as on the cylinder. Unset or 0, the thermometer renders
  as before. ([SUPPORT-2535])
- Thermometer gauge: chart attribute `plotHoverBrightness`, as on the cylinder; a hover colour set with
  `plotFillHoverColor` or `thmFillHoverColor` keeps its place. Unset, the thermometer hovers as before.
  ([SUPPORT-2535])
- Marimekko: chart attribute `valuePadding` also lifts the x-axis percent values that many pixels above
  the x-axis, so a label with a background clears the axis line. Unset or `0`, they sit on the axis as
  before. A chart that already sets `valuePadding` now has its percent values lifted by it; set
  `valuePadding: 0` to keep them on the axis. Their background also reads `valueBorderPadding` as `x,y`
  (for example `5,1`): side padding, then top and bottom padding; a single number pads every side, as
  before. ([SUPPORT-2535])
- Marimekko: `showPlotBorder: 2` draws the plot border between neighbouring columns only, from the top
  of the canvas to the x-axis, in `plotBorderColor`, `plotBorderAlpha` and `plotBorderThickness`; the
  segments in a column have no border, at rest or on hover. A border set on a series or a data item
  still applies. `0` and `1` behave as before. ([SUPPORT-2535])

### Changed

- `borderRadius` now follows the CSS box model. The radius is the outer edge of the chart; the
  background, and any `bgImage`, are rounded and clipped to it whether `showBorder` is on or off.
  Charts that already set `borderRadius` with a thick border get a slightly tighter curve, because
  the radius used to be measured at the centre of the border. With `borderRadius` 0 or unset,
  charts render as before. Maps keep the old `canvasBorderRadius` behaviour. ([SUPPORT-2535])
- FusionTime: a chart border set as a stroke in `chart.style.background` is drawn inside the chart,
  as in the CSS box model; it used to be centred on the edge, so half of it was cut off.
  ([SUPPORT-2535])
- FusionTime: `tooltip.style.header` now applies; its style block was dropped from the tooltip.
  Charts without a header style look as before. The `fusion`, `candy`, `umber`, `gammel` and
  `accessibility` themes set a header style, so their tooltip header changes to it (for example
  SemiBold in `fusion`). ([SUPPORT-2535])
- FusionTime: a chart that already sets `xAxis.style.line` now shows the x-axis line; the style had
  no effect on the x axis before. ([SUPPORT-2535])
- Real-time message log: when a theme sets `messageLogColor`, the log's text, its message titles and
  link text take the chart's base font colour, so they read on the theme's log colour; error messages
  stay red. No existing theme sets `messageLogColor`, and a `messageLogColor` set on the chart keeps
  today's black text and green titles. ([SUPPORT-2535])
- No-data message: `dataEmptyMessageFont`, `dataEmptyMessageFontSize` and `dataEmptyMessageColor`,
  in the chart or a theme, now style the message; they had no effect before. A chart that already
  sets them shows the message in that style. ([SUPPORT-2535])
- Crossline: the hide timer is cleared when the chart is disposed, so `onChangeCrossLine` no longer
  fires for a chart disposed within 20ms of the mouse leaving it. ([SUPPORT-2535])

### Fixed

- Themes: a theme value ending in `\!important` (`'\\!important'` in a JavaScript string) now keeps a
  literal `!important` for the CSS, written right after the value (`1px solid #e7e8f3!important`);
  it was written as `!imporant`, so the browser dropped the value. The space before the escape is
  dropped in every value, text included, so a caption with the escape reads `Totals!important`. A
  theme can now, for example, set the FusionTime calendar frame with
  `'cal-container': { border: '1px solid #e7e8f3 \\!important' }`. A plain trailing ` !important`
  is still the theme priority flag. The `default` and `boilerplate` sample themes use the escape in
  their caption, which now reads `Theme Caption!important`. ([SUPPORT-2535])
- FusionTime: the date range calendar's white background is no longer marked `!important`, so a
  theme can set it, with an escaped `!important` as for the frame, in `cal-container`. Charts that
  do not set it keep the white background. Page CSS that targets the calendar more specifically than
  one class (for example `#chart .fc-cal-container`), or a script that sets its inline background,
  now takes effect too; it used to lose to the `!important`. A rule with one class still loses,
  because the calendar adds its own rule later in the page. ([SUPPORT-2535])
- Themes: with several themes on one chart (a theme list, or `FusionCharts.options.defaultTheme`
  plus the chart's theme), a value from a theme component written as a function now follows the
  theme order against the other themes' values, whatever the letter case of the attribute name. A
  function returns chart attributes in lower case, and the theme that spelled a name first used to
  win: with `defaultTheme: 'fusion'`, a `nova-light` chart took fusion's `paletteColors`. Themes
  written as objects alone merge as before, and a single theme renders as before. ([SUPPORT-2535])
- FusionTime: a `datamarker` setting that is not a list is now skipped. A theme that styles data
  markers (`timeseries.datamarker: [{ style: ... }]`) left an object there on a chart without data
  markers, and the chart failed to render. Data marker lists render as before. ([SUPPORT-2535])
- Themes: on maps, the stops (`colorrange.color`) a theme function returns for a colour range are now
  added to a map whose colour range has none, or that has no colour range; they were dropped, and only
  the start colour stayed. A theme can now shade a map without a colour range by value. Colour ranges
  with stops of their own, themes written as objects, other lists a theme function returns and other
  charts are themed as before. ([SUPPORT-2535])
- Marimekko, stacked bar, stacked column, multi-axis, drag node and error scatter charts no longer
  throw with `dataset: []` or `categories: []`. ([SUPPORT-2535])
- Drag node charts with no data no longer throw a `TypeError` on mouse move. ([SUPPORT-2535])
- FusionTime: the date range text gets a number for `y`, so the `y: NaN` console error is gone. It
  sits where it did. ([SUPPORT-2535])

## [4.2.3] - 2026-09-30

### Security

- Upgrade DOMPurify to 3.4.16, clearing advisories reported against the version bundled in 4.2.2.
  DOMPurify is compiled into `fusioncharts.js`, so upgrading this package is the only way to pick
  the fix up. ([SUPPORT-2538])

### Fixed

- Legend labels no longer take their colour from a series `valuefontcolor`. The rollout label
  colour is now resolved without a legend-text lookup. ([SUPPORT-2424])
- Gantt charts no longer throw when a task bar has no following element. `nextEl` is now guarded
  before the `taskFill` id comparison. ([SUPPORT-2462])

## [4.2.2] - 2026-04-01

### Changed

- The jQuery plugin is now hosted on the FusionCharts CDN, with both
  [versioned](https://cdn.fusioncharts.com/jquery-fusioncharts/v2.0.1/jquery.fusioncharts.min.js)
  and [latest](https://cdn.fusioncharts.com/jquery-fusioncharts/latest/jquery.fusioncharts.min.js)
  paths available.

### Fixed

- Scroll position now resets to the beginning when the chart type is changed.
- Zoom, reset and scroll behaviour in ZoomLine charts. Zoom and reset states are maintained
  correctly across multiple zoom levels and when scrolling.
- `showPlotBorder` with `plotBorderThickness` no longer draws thin internal lines in negative
  stacks. Borders render seamlessly between segments in stacked column 2D charts.

## [4.2.1] - 2026-01-27

### Security

- Upgrade jsPDF and DOMPurify. ([SUPPORT-2507])

### Added

- FusionTime: strict, min and max padding controls on the time axis, with expanded domain
  utilities. ([SUPPORT-2445])

### Fixed

- Horizontal scroll now renders correctly. An extra vertical-scroll check was preventing it.
  ([SUPPORT-2502])

## [4.2.0] - 2025-09-05

- See [Version History](https://www.fusioncharts.com/dev/upgrading/change-log) on the developer
  site for releases at and before 4.2.0.

[4.3.0]: https://github.com/fusioncharts/fusioncharts-dist/releases/tag/4.3.0
[4.2.3]: https://github.com/fusioncharts/fusioncharts-dist/releases/tag/4.2.3
[4.2.2]: https://github.com/fusioncharts/fusioncharts-dist/releases/tag/4.2.2
[4.2.1]: https://github.com/fusioncharts/fusioncharts-dist/releases/tag/4.2.1
[4.2.0]: https://github.com/fusioncharts/fusioncharts-dist/releases/tag/4.2.0
[SUPPORT-2535]: https://www.fusioncharts.com/contact-support
[SUPPORT-2538]: https://www.fusioncharts.com/contact-support
[SUPPORT-2507]: https://www.fusioncharts.com/contact-support
[SUPPORT-2502]: https://www.fusioncharts.com/contact-support
[SUPPORT-2462]: https://www.fusioncharts.com/contact-support
[SUPPORT-2445]: https://www.fusioncharts.com/contact-support
[SUPPORT-2424]: https://www.fusioncharts.com/contact-support
