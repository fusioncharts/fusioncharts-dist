/*
 Nova Theme tokens
 FusionCharts JavaScript Library

 Copyright FusionCharts, Inc.
 License Information at <http://www.fusioncharts.com/license>
*/

// Design tokens for nova-light and nova-dark.
// Source: "FusionCharts Theme Spec, Flat, Rev 2" (27-Oct-2026), sections 1 to 8.
// Each colour row holds the dark and the light value; the spec reference is in the comment.
// This folder is outside develop/src on purpose: rollup builds every folder in develop/src as a theme.
const COLORS = Object.freeze({
  // 2.1 Series palette, in order
  palette1: { dark: '#1FBD87', light: '#1A9D70' },
  palette2: { dark: '#8A6EFF', light: '#8A6EFF' },
  palette3: { dark: '#F0722A', light: '#E95F10' },
  palette4: { dark: '#3E92F0', light: '#348CEF' },
  palette5: { dark: '#12C0DE', light: '#0E98B0' },
  palette6: { dark: '#F0507A', light: '#F0507A' },
  palette7: { dark: '#D6469E', light: '#D6469E' },
  palette8: { dark: '#C99A1E', light: '#AD851A' },
  palette9: { dark: '#9B6BE0', light: '#9B6BE0' },
  palette10: { dark: '#5C8FD6', light: '#588CD5' },
  palette11: { dark: '#3FAE8A', light: '#389B7B' },
  palette12: { dark: '#7C8896', light: '#7C8896' },
  // 10.14 Drag node hover and selection: the palette 10% darker in light (mixed 10% toward black) and 10% lighter
  // in dark (10% toward white), pre-baked (Catalin and Meher, 13-Dec-2026, R10636 35)
  nodeHover1: { dark: '#35C493', light: '#178D65' },
  nodeHover2: { dark: '#967CFF', light: '#7C63E6' },
  nodeHover3: { dark: '#F2803F', light: '#D2560E' },
  nodeHover4: { dark: '#519DF2', light: '#2F7ED7' },
  nodeHover5: { dark: '#2AC6E1', light: '#0D899E' },
  nodeHover6: { dark: '#F26287', light: '#D8486E' },
  nodeHover7: { dark: '#DA58A8', light: '#C13F8E' },
  nodeHover8: { dark: '#CEA434', light: '#9C7817' },
  nodeHover9: { dark: '#A57AE3', light: '#8C60CA' },
  nodeHover10: { dark: '#6C9ADA', light: '#4F7EC0' },
  nodeHover11: { dark: '#52B696', light: '#328C6F' },
  nodeHover12: { dark: '#8994A0', light: '#707A87' },

  // 2.3 to 2.5 Semantic colours
  gain: { dark: '#22C55E', light: '#1B9F4C' },
  loss: { dark: '#EF4444', light: '#EF4444' },
  neutral: { dark: '#6B7280', light: '#6B7280' },

  // 2.7 Doughnut hole border, 1px (read by the 4.3.0 core, doughnutHoleBorderColor)
  holeBorder: { dark: '#2A2D42', light: '#E3E5F0' },

  // 8.2 Tooltip shadow: 0 12px 32px black alpha 53 (dark), 0 16px 36px black alpha 13 (light). Not
  // colours, but they differ by variant, so they live here (read by the 4.3.0 core, toolTipShadow*)
  tooltipShadowYOffset: { dark: '12', light: '16' },
  tooltipShadowBlur: { dark: '32', light: '36' },
  tooltipShadowAlpha: { dark: '53', light: '13' },

  // 3.1 Chart background, 10.4 treemap and sunburst tile border
  background: { dark: '#0D0D10', light: '#FFFFFF' },

  // 3.3 Chart border (same as tooltip border, 8.2); 10.3 map region border (Meher, 14-Dec-2026, qe.13)
  border: { dark: '#2A2D42', light: '#E7E8F3' },

  // 3.4 3D canvas base, 4.1 grid lines, 4.9 vertical separators, 10.7 gantt grid, 10.13 radar web
  grid: { dark: '#1B2036', light: '#EEF0F6' },

  // 4.3 X-axis line
  xAxisLine: { dark: '#2A3050', light: '#B4B8CA' },

  // 4.4 tick marks, 4.5 axis titles, 5.4 subtitle, 11.2 y-axis values
  subtext: { dark: '#8A90A8', light: '#666B80' },

  // 5.3 Base text, 6.2 values, 8.4 tooltip title and value, 10.1 gauge needle, 10.11 bullet target
  text: { dark: '#F4F5F9', light: '#1F2333' },

  // 5.4 Title
  title: { dark: '#F8F9FF', light: '#1F2333' },

  // 7.3 Legend items, 11.2 x-axis category labels, 10.9 median and whiskers, 10.10 error bars
  label: { dark: '#B7BBD6', light: '#3A3F55' },

  // 7.6 Legend scroll track and thumb (same as 9.6)
  scrollTrack: { dark: '#1B2036', light: '#EEF0F6' },
  scrollThumb: { dark: '#3A3F63', light: '#C9CCDA' },

  // 2.9 Text drawn on palette colour 1 (marimekko x-axis percent values): the card colour in dark (8.0:1 on
  // #1FBD87), the text colour in light (4.5:1 on #1A9D70); the 6.2 value colour fails in dark (2.2:1)
  // (Meher, 28-Nov-2026: QE4-02)
  onPalette1: { dark: '#0D0D10', light: '#1F2333' },

  // 2.9 Text on the FusionTime y-value crossline tags, which take the series colour: the card colour in dark
  // (4.8:1 or more on all 12 palette colours; the text colour gives 2.0 to 3.7:1); light keeps the text colour,
  // which fails on palette 2, 7, 9 and 12 with any text token, held for Design (Meher, 28-Nov-2026: FT3-15)
  valueTagText: { dark: '#0D0D10', light: '#1F2333' },

  // 8.1 Tooltip background
  tooltipBg: { dark: '#12141F', light: '#FFFFFF' },

  // 8.2 Tooltip border
  tooltipBorder: { dark: '#2A2D42', light: '#E7E8F3' },

  // 8.4 Tooltip series label (FusionTime); also the rows of series not under the cursor in the XT shared
  // tooltip (toolTipGrayOutColor, BUG-0033/34)
  tooltipLabel: { dark: '#9BA0C0', light: '#5F6478' },

  // 9.4 Crossline band behind the hovered category
  crossLineBand: { dark: '#161A2E', light: '#F1F0FC' },

  // 9.6 Chart scroll bar base colour; the engine draws the track in this colour and the thumb 40% darker,
  // so the track and thumb colours cannot both match the spec. Light: track = spec track. Dark: the spec
  // thumb is lighter than its track, which the engine cannot draw; track = spec thumb, thumb #23263B
  scrollBase: { dark: '#3A3F63', light: '#EEF0F6' },

  // 9.7 Zoom toolbar button and icon
  zoomButton: { dark: '#12141F', light: '#FFFFFF' },
  zoomIcon: { dark: '#8A90A8', light: '#666B80' },

  // 10.1 Cylinder and thermometer fill. Nova sets useFlatGaugeFill on both (E15; 10.20), so the fluid is drawn
  // in the fill as given: palette 1 (Batch 7, a pre-divided value showed as #2DFFC1; the thermometer's
  // pre-divided #27EDA9 / #21C58C went with 10.20)
  cylinderFill: { dark: '#1FBD87', light: '#1A9D70' },

  // 10.18 Cylinder glass (iteration 2, Design 15-Dec-2026): dark #FFFFFF at alpha 4 over the card, as a solid
  // colour (the 4.3.0 core draws the flat glass at alpha 100); light as given
  cylinderGlass: { dark: '#17171A', light: '#F4F5FA' },

  // 10.11 Bullet graph ranges, low to high, each a step further from the card background
  bulletRange1: { dark: '#16181F', light: '#F6F7FB' },
  bulletRange2: { dark: '#1B2036', light: '#EEF0F6' },
  bulletRange3: { dark: '#232840', light: '#E3E6F0' },

  // 2.10 Sequential scale, 5 stops low to high: hsl(152, 55%, L), L from 20% to 68% (dark) and 92% to 32%
  // (light); values are the spec's corrected stops, which match the rule exactly
  sequential1: { dark: '#174F35', light: '#DFF6EB' },
  sequential2: { dark: '#257E55', light: '#A4E5C7' },
  sequential3: { dark: '#32AE74', light: '#69D3A2' },
  sequential4: { dark: '#51CD93', light: '#36BA7C' },
  sequential5: { dark: '#81DAB0', light: '#257E55' },

  // 2.11 Diverging scale: loss, diverging2, neutral, diverging4, gain; RGB midpoints as the spec lists them
  diverging2: { dark: '#AD5B62', light: '#AD5B62' },
  diverging4: { dark: '#469C6F', light: '#438866' },

  // 10.3 Map entities without data
  mapNoData: { dark: '#3A3F55', light: '#D5D8E3' },

  // 10.7 Gantt header (grid uses 4.1, milestone palette 3)
  ganttHeader: { dark: '#12141F', light: '#F6F7FB' }
});

// Values that are the same in both variants. Sizes in px, alphas 0 to 100.
const SHARED = Object.freeze({
  // 2.6 Flat fill; overlapping area families use the engine's own area default, as spec 10 gives no value
  plotFillAlpha: '100',
  overlapFillAlpha: '70',
  // 3.1 Opaque chart background
  backgroundAlpha: '100',
  // 3.3 Chart border width and alpha
  borderThickness: '1',
  borderAlpha: '100',
  // 3.4 3D base depth, canvas depth
  canvasBaseDepth: '4',
  canvasBgDepth: '0',
  // 3.4 Near-flat 3D pies: slice depth (spec gives none; as thin as the canvas base)
  pieSliceDepth: '4',
  // 4.1 Grid line width and alpha
  gridThickness: '1',
  gridAlpha: '100',
  // 4.3 X-axis line width
  xAxisLineThickness: '1',
  // 4.4 Tick marks 1px; minor ticks alpha 50
  tickThickness: '1',
  minorTickAlpha: '50',
  // 5.1 Font: the standard system stack (Product, 16-Nov-2026); bold where the spec asks for 700 or 900
  fontFamily: 'Arial, Helvetica, sans-serif',
  // 5.3 Base size
  baseFontSize: '13',
  // 5.4 Title and subtitle sizes (title clamps 18 to 28 in the demo; the theme uses the minimum)
  titleFontSize: '18',
  subtitleFontSize: '14',
  // 4.5 and 11.2 Axis title, x labels, y values
  axisTitleFontSize: '13',
  xLabelFontSize: '13',
  yValueFontSize: '12',
  // 7.3 Legend item size
  legendFontSize: '14',
  // 8.1 Tooltip background alpha
  tooltipBgAlpha: '100',
  // 8.2 Tooltip border width, alpha, radius
  tooltipBorderThickness: '1',
  tooltipBorderAlpha: '100',
  tooltipBorderRadius: '12',
  // 8.3 Tooltip padding 10px 14px, vertical then horizontal (the 4.3.0 core reads the 2 value form; a user's own
  // toolTipPadding still wins)
  tooltipPadding: '10 14',
  // 8.4 Tooltip text size
  tooltipFontSize: '13',
  // 8.4 Tooltip title 13px/700, series label 500 and value 700 (FusionTime; Arial draws 500 as regular).
  // Deviation from spec 8.4 (title 15px), Meher, 03-Dec-2026, Batch 7 R02: the title and value sit inline,
  // so they take the same size
  tooltipTitleFontSize: '13',
  tooltipTitleWeight: '700',
  tooltipLabelWeight: '500',
  tooltipValueWeight: '700',
  // 4.6 Spacing around captions, labels and values
  chartMargin: '24',
  // 4.6 Spark chart bottom margin: the engine's watermark space (gauges use 37px), so the trial mark always has
  // 10px of headroom under the canvas, whatever the chart height (Meher, 15-Dec-2026; the engine's spark margin is 3px)
  sparkBottomMargin: '37',
  // The engine scales the top and bottom margins down once the plot is under minChartHeight percent of the chart
  // height (default 50); 10 keeps the full bottom margin down to about 70px tall
  sparkMinChartHeight: '10',
  captionPadding: '16',
  axisNamePadding: '12',
  labelPadding: '8',
  legendPadding: '16',
  // 6.2 Doughnut centre value
  centerLabelFontSize: '20',
  // 9.4 Crossline: 1px line alpha, band alpha
  crossLineAlpha: '100',
  crossLineBandAlpha: '40',
  // 9.5 Line and spline strokes
  lineThickness: '2.5',
  // 9.6 Scroll bars 8px: the engine draws the track and thumb 1px shorter than scrollHeight
  // (fc-core scroll-track.js), so 9 draws 8 (Meher, 28-Nov-2026: QE4-05)
  scrollHeight: '9',
  // 9.7 Zoom pane fill alpha
  zoomPaneAlpha: '15',
  // 11.3 Scatter points (fill alpha 90, hover alpha 100)
  scatterRadius: '5',
  scatterHoverRadius: '7',
  scatterAlpha: '90',
  // 11.3 Trend lines: 1.5px dashed 4-4
  trendlineThickness: '1.5',
  trendlineDash: '4',
  // 11.1 Annotation text size
  annotationFontSize: '12',
  // 11.4 Bubble fill, border and hover alpha
  bubbleAlpha: '60',
  bubbleBorderAlpha: '100',
  bubbleHoverAlpha: '85',
  // 11.5 Legend swatch 12px: the engine draws it inside a circle of legend font size + 1 (15px) times the scale;
  // a circle fills that diameter (15 x 0.8), a square has side diameter / sqrt(2) (15 x 1.13 / 1.414)
  legendCircleScale: '0.8',
  legendSquareScale: '1.13',
  // 11.5 Legend item gap 32px, from a label to the next swatch, and 8px from a swatch to its label. With
  // legendIconTextGap the 4.3.0 core measures both to the visible swatch, so squares and circles take the
  // same values (the qe.6 core measured the gap to the swatch's box: squares took 29.5)
  legendItemGap: '32',
  legendItemGapCircle: '32',
  legendIconTextGap: '8',
  // 9.1 Hover: the hovered plot at 108% brightness (read by the 4.3.0 core, plotHoverBrightness)
  plotHoverBrightness: '108',
  // 10.3 Map hover: the hovered region's own fill at 110% brightness, "+10% lightness" (read by the 4.3.0
  // core, plotHoverBrightness on maps; Meher, 14-Dec-2026)
  mapHoverBrightness: '110',
  // 10.4 Treemap header line height, room for the 13px label (11.2)
  treemapLabelLineHeight: '18',
  // 10.5 Sankey and chord link alpha
  linkAlpha: '35',
  // 10.8 Candlestick wick alpha
  wickAlpha: '70',
  // 10.9 Box and whisker box fill alpha: solid (Design, 15-Dec-2026; was 30)
  boxAlpha: '100',
  // 10.10 Error bar thickness
  errorBarThickness: '1.5',
  // 10.13 Radar fill alpha
  radarFillAlpha: '25',
  // FusionTime (10.15): styles take CSS-like values, so opacities run 0 to 1. Kept as strings like every
  // other token: the theme engine drops a numeric 0
  // 8.3 Tooltip padding (HTML tooltip, so the spec's two values fit)
  timeTooltipPadding: '10px 14px',
  // 9.4 Crossline band alpha 40
  timeCrossLineBandOpacity: '0.4',
  // 10.8 Candlestick wick alpha 70
  timeWickOpacity: '0.7',
  // 9.6 Navigator scroll bar 8px (read by the 4.3.0 core, navigator.scrollbar.height)
  navigatorScrollHeight: '8',
  // 9.1 Hover brightness on columns and candles (the scaleY 1.02 lift is out of scope for 4.3.0)
  timePlotHoverBrightness: '108%',
  // 4.4 Minor tick alpha 50
  timeMinorTickOpacity: '0.5',
  // 11.6 Navigator window: main colour at alpha 12; window and handles take a 1px border
  navigatorWindowOpacity: '0.12',
  navigatorBorderThickness: '1',
  // 11.6 Navigator outside the window: the chart background at alpha 60
  navigatorOutsideOpacity: '0.6',
  // 11.6 Navigator preview series: the palette colour at alpha 40
  navigatorPreviewOpacity: '0.4',
  // 2.6 Area fill (the overlap alpha, 70)
  timeAreaOpacity: '0.7',
  // 5.2, 5.4, 5.6 Weights: 900 titles, 500 labels (subtitle, axis titles, axis labels, range buttons and
  // date range text). FusionTime takes numeric weights; other charts take them from the 4.3.0 core
  // (captionFontWeight and the other *FontWeight attributes), an older core draws bold or normal (Product,
  // 16-Nov-2026). Arial draws 500 as regular. The legend keeps the engine weight (Meher, 28-Nov-2026: C3)
  timeTitleWeight: '900',
  timeLabelWeight: '500',
  // 5.1 12px floor for the crossline tags, the calendar and the Apply and Cancel buttons (engine 10px and
  // 11px; Meher, 28-Nov-2026: FT3-14, FT3-21)
  timeSmallFontSize: '12',
  // 11.7 Range selector button size; pill radius (the button is about 18px tall)
  rangeButtonFontSize: '12',
  rangePillRadius: '9',
  // 10.1 Angular gauge tick and limit values from the dial, as in fusion (engine 2px; Catalin, 13-Dec-2026)
  gaugeTickValueDistance: '10'
});

const PALETTE_SIZE = 12;
const PALETTE_KEYS = Array.from({ length: PALETTE_SIZE }, (_, i) => `palette${i + 1}`);
const NODE_HOVER_KEYS = Array.from({ length: PALETTE_SIZE }, (_, i) => `nodeHover${i + 1}`);

// Flat token set for one variant: shared values, one colour per key, and the palette and the node hover colours
// as ordered arrays.
const resolve = (variant) => {
  const tokens = Object.assign({}, SHARED);

  Object.keys(COLORS)
    .filter((key) => PALETTE_KEYS.indexOf(key) === -1 && NODE_HOVER_KEYS.indexOf(key) === -1)
    .forEach((key) => {
      tokens[key] = COLORS[key][variant];
    });
  tokens.palette = PALETTE_KEYS.map((key) => COLORS[key][variant]);
  tokens.nodeHover = NODE_HOVER_KEYS.map((key) => COLORS[key][variant]);

  return Object.freeze(tokens);
};

var tokens = Object.freeze({
  dark: resolve('dark'),
  light: resolve('light')
});

/*
 Nova Theme factory
 FusionCharts JavaScript Library

 Copyright FusionCharts, Inc.
 License Information at <http://www.fusioncharts.com/license>
*/

// Chart blocks shared by several chart types; each type gets its own merged copy (see createNovaTheme).
const families = (t) => {
  // 2.2 One series uses palette colour 1 for every plot
  const single = { paletteColors: t.palette[0] };

  // 9.4 The engine draws one crossline per chart: a category-wide band on charts with columns or bars,
  // a 1px line otherwise; one colour and alpha serve both, so each family picks the matching spec value
  // 3D and real-time charts draw it only when they opt in (read by the 4.3.0 core; QE6 functional crossline)
  const crossOptIn = { crossLineIn3D: '1', crossLineInRealtime: '1' };
  const crossBand = Object.assign({
    drawCrossLine: '1', crossLineColor: t.crossLineBand, crossLineAlpha: t.crossLineBandAlpha
  }, crossOptIn);
  const crossLine = Object.assign({
    drawCrossLine: '1', crossLineColor: t.grid, crossLineAlpha: t.crossLineAlpha
  }, crossOptIn);

  // 9.2, 9.3 Anchors hide at rest and show on hover (R10636 4, 5, 6; Catalin and Meher, 13-Dec-2026): drawn
  // fully transparent, at full alpha on hover; the engine needs both hover alphas, as it multiplies the fill
  // alpha by the anchor alpha. The line legend swatch reads anchorBgAlpha, not anchorAlpha, so it keeps the
  // series colour (7.2). Anchors take the 11.3 point style: series fill, card-coloured border. A user who
  // wants anchors at rest sets anchorAlpha
  const anchors = {
    drawAnchors: '1',
    anchorAlpha: '0',
    anchorHoverAlpha: '100',
    anchorBgHoverAlpha: '100',
    anchorBgColor: 'inherit',
    anchorBorderColor: t.background
  };

  // 9.5 Line and spline strokes, with the anchor style above
  const lines = Object.assign({ lineThickness: t.lineThickness }, anchors);

  // 2.6 Families where an area can cover another series; the engine applies one alpha to every plot,
  // so in combination charts the columns take it too
  const overlap = { plotFillAlpha: t.overlapFillAlpha };

  // 9.6 Flat scroll bar, no buttons; track and thumb in their own colours (read by the 4.3.0 core; an
  // older core draws the thumb 40% darker than scrollColor; QE6-03). A vertical bar (scroll bar charts,
  // gantt, legend) reads scrollWidth for its thickness, so both are 8px (R10636 18, 19)
  const scroll = {
    flatScrollBars: '1',
    scrollShowButtons: '0',
    scrollHeight: t.scrollHeight,
    scrollWidth: t.scrollHeight,
    scrollColor: t.scrollBase,
    scrollTrackColor: t.scrollTrack,
    scrollTrackBorderColor: t.scrollTrack,
    scrollThumbColor: t.scrollThumb,
    scrollThumbBorderColor: t.scrollThumb
  };

  // 9.7 Zoom toolbar buttons look like small tooltips; the icon turns the title colour on hover. The zoom
  // tools load fixed state colours over these unless toolbarColorsInAllStates is set (read by the 4.3.0
  // core; QE6-02)
  const toolbar = {
    toolbarButtonColor: t.zoomButton,
    toolbarButtonBorderColor: t.tooltipBorder,
    toolbarSymbolColor: t.zoomButton,
    toolbarSymbolBorderColor: t.zoomIcon,
    toolbarColorsInAllStates: '1',
    toolbarButtonHoverBorderColor: t.tooltipBorder,
    toolbarSymbolHoverColor: t.title
  };

  // 7.1 Combination charts: each series shows the engine's icon for its own type (a line with its anchor, a
  // small column, an area), as in the existing themes (R10636 8 to 12; Catalin and Meher, 13-Dec-2026). The
  // custom swatch of the base applies to every series of a chart, so it is turned off here, at the engine's
  // icon size
  const engineLegendIcon = { drawCustomLegendIcon: '0', legendIconScale: '1' };

  // 7.1 Circle legend swatch
  const circle = { legendIconSides: '2', legendIconScale: t.legendCircleScale, legendItemGap: t.legendItemGapCircle };

  // 2.6, 4.8, 6.1, 6.5, 7.1 Pie and doughnut: slice labels and percent values on connector lines, as in the
  // existing themes (Design, 15-Dec-2026; were off), legend at the bottom, absolute value in the tooltip.
  // Connectors take the subtext grey of annotation lines (11.1; engine default #767575; Meher, 28-Nov-2026:
  // qe.1 NOVA-13)
  const pie = Object.assign({
    showLegend: '1',
    showLabels: '1',
    showValues: '1',
    showPercentValues: '1',
    showPercentInTooltip: '0',
    use3DLighting: '0',
    smartLineColor: t.subtext
  }, circle);

  // 11.3 Scatter points: circle, palette fill alpha 90, 1px border in the card colour, hover radius 7 alpha 100.
  // The border is one colour for every series, so it stays at chart level, where a user's chart-level
  // anchorBorderColor still wins
  const scatter = Object.assign({
    anchorBorderColor: t.background,
    anchorSides: '1',
    anchorRadius: t.scatterRadius,
    anchorBgAlpha: t.scatterAlpha,
    anchorBorderThickness: '1',
    anchorHoverRadius: t.scatterHoverRadius,
    anchorHoverAlpha: '100',
    anchorBgHoverAlpha: '100',
    // 11.3 Regression line as a trend line: subtext, 1.5px. Without a colour the engine draws it in
    // anchorBorderColor, the card colour above (R10636 14, 15, 38). The engine has no dash for it
    regressionLineColor: t.subtext,
    regressionLineThickness: t.trendlineThickness
  }, circle);
  // 9.5 The line a user draws through scatter points (drawLine) is a line stroke, 2.5px (engine 2px; Meher,
  // 28-Nov-2026: qe.1 #7, NOVA-27); scatter, error scatter and select scatter share the scatter dataset
  const scatterLine = { lineThickness: t.lineThickness };

  // 4.4, 11.2 Gauge and bullet scales: 1px ticks in subtext, minor ticks alpha 50, tick values styled as
  // y-axis values
  const ticks = {
    majorTMColor: t.subtext,
    majorTMAlpha: '100',
    majorTMThickness: t.tickThickness,
    minorTMColor: t.subtext,
    minorTMAlpha: t.minorTickAlpha,
    minorTMThickness: t.tickThickness,
    labelFontColor: t.subtext,
    labelFontSize: t.yValueFontSize
  };

  // 10.1 Gauges: flat colour-range fill (the engine default is a gradient), no band border
  const gauge = Object.assign({ showGaugeBorder: '0', gaugeFillMix: '{color}' }, ticks);

  // 4.3 Inverse y-axis charts: the engine draws the x-axis line at the canvas bottom, the far end of an
  // inverse axis, so the axis (line, labels, title) sits at the top, the zero end (R10636 30, 31; Meher,
  // 13-Dec-2026). A user xAxisPosition wins
  const inverse = { xAxisPosition: 'top' };

  // 10.12 Spark charts: period bands (shown only when the user sets periodLength) in the grid colour.
  // 9.4 The spark hover band is a category-wide crossline the engine draws by default in #EEEEEE alpha 50,
  // a light bar on the dark card; it takes the crossline band colour and alpha (BUG-0041/42, qe.6 BUG-0102/103).
  // 4.6 A fixed bottom margin keeps the canvas and its axis line above the trial mark (the engine's 3px put the
  // mark inside the canvas; Meher, 15-Dec-2026). minChartHeight, read by the engine (commonchartapi), lets a short
  // chart keep that margin instead of the engine scaling it down (80px tall: 24px, on the mark). A user
  // chartBottomMargin or minChartHeight wins
  const spark = {
    periodColor: t.grid,
    crossLineColor: t.crossLineBand,
    crossLineAlpha: t.crossLineBandAlpha,
    chartBottomMargin: t.sparkBottomMargin,
    minChartHeight: t.sparkMinChartHeight
  };

  return {
    circle,
    single,
    crossBand,
    crossLine,
    lines,
    anchors,
    overlap,
    scroll,
    toolbar,
    pie,
    engineLegendIcon,
    scatter,
    scatterLine,
    inverse,

    // 9.7 Zoom pane in the main colour; the engine draws no pane border. 4.7 Labels take the engine's own
    // layout, as in the existing themes, never staggered into two rows (R10636 4, 5, 6; Meher, 13-Dec-2026)
    zoomline: Object.assign({
      zoomPaneBgColor: t.palette[0],
      zoomPaneBgAlpha: t.zoomPaneAlpha,
      zoomPaneBorderColor: t.palette[0],
      crossLineColor: t.grid,
      crossLineAlpha: t.crossLineAlpha,
      crossLineThickness: '1'
    }, lines, scroll, toolbar),

    // 6.2 Doughnut centre: empty, the value is on the slice label (Design, 15-Dec-2026; was the lead slice
    // percent, QE6-05); a centre label the user sets is 20px, 700. 2.7 1px border on the hole only (QE6-04)
    doughnut: Object.assign({
      centerLabelFontSize: t.centerLabelFontSize,
      centerLabelColor: t.title,
      centerLabelBold: '1',
      doughnutHoleBorderThickness: '1',
      doughnutHoleBorderColor: t.holeBorder,
      doughnutHoleBorderAlpha: '100'
    }, pie),

    // 6.2 Doughnut 3D centre: empty, as on Doughnut 2D (Design, 15-Dec-2026); a centre label the user sets
    // is drawn (the 4.3.0 core draws it only with showCenterLabel3D) at 20px, 700
    doughnut3d: {
      showCenterLabel3D: '1',
      centerLabelFontSize: t.centerLabelFontSize,
      centerLabelColor: t.title,
      centerLabelBold: '1',
      // 2.7 1px border on the hole only, an ellipse on the top face, as on Doughnut 2D (read by the 4.3.0 core; Batch 7)
      doughnutHoleBorderThickness: '1',
      doughnutHoleBorderColor: t.holeBorder,
      doughnutHoleBorderAlpha: '100'
    },

    // 11.4 Bubbles: flat palette fill alpha 60, 1px border in the same colour, hover alpha 85, quadrant lines = grid
    bubble: Object.assign({
      use3DLighting: '0',
      plotFillAlpha: t.bubbleAlpha,
      showPlotBorder: '1',
      plotBorderThickness: '1',
      plotBorderAlpha: t.bubbleBorderAlpha,
      plotFillHoverAlpha: t.bubbleHoverAlpha,
      quadrantLineColor: t.grid,
      quadrantLineAlpha: t.gridAlpha,
      quadrantLineThickness: t.gridThickness
    }, circle),

    // 3.4 Near-flat 3D pies: thin slices. The engine still shades the top face with a light-to-dark gradient
    // when use3DLighting is 0
    pie3d: Object.assign({ pieSliceDepth: t.pieSliceDepth }, pie),

    // 10.16 Pareto: the cumulative line takes palette 2, after the palette 1 bars (engine default #333333,
    // 1.5:1 on the dark card; Meher, 28-Nov-2026: QE4-01); 2.5px and the hover anchors come from the lines
    // block. Its anchors take the line colour as a hex: the pareto line throws on anchorBgColor 'inherit',
    // with or without a theme (4.3.0-qe.10)
    pareto: { lineColor: t.palette[1], anchorBgColor: t.palette[1] },

    // 10.19 Marimekko percent labels (Design proposal of 15-Dec-2026; replaces QE4-02, no chip): the x-axis
    // percent values in small chips in the tooltip colours (8.1, 8.2, 8.4), 11px bold, radius 4, padded 5px
    // at the sides and 1px top and bottom (the 4.3.0 core reads valueBorderPadding '5,1' on the percent values;
    // an older core falls back to 2 on every side; Meher, 15-Dec-2026: "more left right padding"). Columns kept apart by a 1px card-coloured
    // border, as treemap tiles (10.4), between columns only: no line between the series in a column
    // (showPlotBorder 2, read by the 4.3.0 core; an older core reads it as 1, a border round every segment;
    // Meher, 15-Dec-2026). No sums by default (engine default on). The engine styles the percent values and the
    // segment values as one, so a user who shows segment values gets them without chips: the chart function
    // swaps in plainMarimekko (6.3, Meher, 15-Dec-2026). Chips 6px above the x-axis (8px in the spec table, 6px
    // as drawn in it; Meher, 15-Dec-2026: "reduce the padding a bit"): the 4.3.0 core lifts the percent values
    // by valuePadding, 5 here as the 1px bottom padding leaves 1px more (an older core leaves them on the
    // axis; Meher, 15-Dec-2026, Nova only).
    // The engine's overlap skip and month label thinning are not in the 4.3.0 core: tech debt (FXT-18)
    marimekko: {
      showSum: '0',
      valueFontSize: '11',
      valueFontBold: '1',
      // Chip text #F8F9FF dark, #1F2333 light (10.19), the title token
      valueFontColor: t.title,
      valueBgColor: t.tooltipBg,
      valueBgAlpha: '100',
      valueBorderColor: t.tooltipBorder,
      valueBorderAlpha: '100',
      valueBorderThickness: t.tooltipBorderThickness,
      valueBorderRadius: '4',
      valueBorderPadding: '5,1',
      valuePadding: '5',
      showPlotBorder: '2',
      plotBorderColor: t.background,
      plotBorderAlpha: '100',
      plotBorderThickness: '1'
    },

    // 6.5, 10.6 Funnel and pyramid: flat 2D slices in palette order. Values on, so the percent shows on the
    // chart (6.1 hides values on bars and lines only), labels beside the slices on connector lines. The label
    // and its percent are one text, which reads only labelFontBold: bold, as values are 700 (5.6; Meher,
    // 28-Nov-2026: BUG-0027/28). 7.1 Circle legend swatch, as on pie (BUG-0049/50)
    funnel: Object.assign({
      is2D: '1',
      // 11.1 Connector lines from each slice to its label, 1px subtext grey, as annotation lines (Design,
      // 15-Dec-2026; were hidden, alpha 0)
      smartLineColor: t.subtext,
      smartLineThickness: '1',
      smartLineAlpha: '100',
      showValues: '1',
      showPercentValues: '1',
      showPercentInTooltip: '0',
      labelFontBold: '1'
    }, circle),

    // The colour attributes below are the lowest of the engine's aliases for each value, so any alias a
    // user sets still wins over the theme

    // 10.1 Angular gauge: flat pivot and needle in the text colour. Tick and limit values 10px from the dial,
    // as in fusion (engine 2px; Catalin, 13-Dec-2026); set on the lower alias, so a user tickValueDistance or
    // displayValueDistance wins
    angulargauge: Object.assign({
      displayValueDistance: t.gaugeTickValueDistance,
      pivotBgColor: t.text,
      pivotFillMix: '{color}'
    }, gauge),

    // 10.1 Linear gauge pointer in the text colour; base showShadow 0 also turns off its shadow
    hlineargauge: Object.assign({
      pointerColor: t.text,
      pointerBorderColor: t.text
    }, gauge),

    // 10.1 LED gaps take the card colour (engine default black). Unlit LEDs keep their band colour under a
    // card-coloured veil at alpha 50, so a band above the value still shows, e.g. the red band of an hled
    // (engine: a dark overlay; QE, Meher, 14-Dec-2026, qe.13; was the grid colour at full alpha); flat fill
    // (ledGapColor, ledUnlit*, useFlatGaugeFill are read by the 4.3.0 core; qe.2 NOVA-26). Hover off: an older core paints a hovered LED with a fixed
    // light-to-dark gradient, which breaks the flat fill (2.6)
    led: Object.assign({
      ledBgColor: t.background,
      ledGapColor: t.background,
      ledUnlitColor: t.background,
      ledUnlitAlpha: '50',
      useFlatGaugeFill: '1',
      showHoverEffect: '0'
    }, gauge),

    // 10.1 Bulb: flat fill. The value sits centred in the bulb, as in fusion (engine: below it), in the text
    // colour that reads on palette 1 (R10636 26, 27; Catalin, 13-Dec-2026), plain text (QE, Meher, 14-Dec-2026)
    bulb: { is3D: '0', placeValuesInside: '1', valueFontColor: t.onPalette1 },

    // 10.1 Cylinder and thermometer: fluid in palette 1 (see tokens.js).
    // Cylinder (10.18 iteration 2, Design 15-Dec-2026): flat fluid with a lighter level surface, a faint glass,
    // a 1px outline in the x-axis line colour with a tinted rim opening, no base rims (useFlatGaugeFill and the
    // gauge border, read by the 4.3.0 core; an older core draws the glass as a gradient at alpha 30, also over
    // the fluid, and no outline; QE6-18). Shallow perspective (cylYScale 16, engine default 30), a tick every
    // 25% and a minor tick every 5% on a 0 to 100 scale, the value under the base at 16px bold. Hover: 108%
    // brightness from the base block (plotHoverBrightness)
    cylinder: Object.assign({
      cylFillColor: t.cylinderFill,
      cylGlassColor: t.cylinderGlass,
      useFlatGaugeFill: '1',
      showGaugeBorder: '1',
      gaugeBorderColor: t.xAxisLine,
      gaugeBorderAlpha: '100',
      gaugeBorderThickness: t.xAxisLineThickness,
      cylYScale: '16',
      // scale 20px from the tank, value 12px under the base (Meher, 15-Dec-2026: "even closer"), tank top 40px under the caption block (70px in the
      // proposal; Meher, 15-Dec-2026: "make it 40 or so"); ticks
      // 10px and 5px long, labels 8px from them (the engine adds 2px to tickValueDistance) (10.18)
      tickMarkDistance: '20',
      majorTMHeight: '10',
      minorTMHeight: '5',
      tickValueDistance: '6',
      valuePadding: '9',
      captionPadding: '41',
      majorTMNumber: '5',
      minorTMNumber: '4',
      // the value shows, though the base block turns values off (6.1); a user showValue or showValues wins;
      // 16px bold, as the thermometer (spec 6.2: values 13 to 20px, 700; Meher, 15-Dec-2026)
      showValues: '1',
      valueFontSize: '16',
      valueFontBold: '1',
      valueFontColor: t.title
    }, ticks),
    // 10.20 Thermometer (Design proposal of 15-Dec-2026): flat, as the cylinder. Mercury in the single-series
    // colour, glass as the cylinder's, 1px outline in the x-axis line colour round tube and bulb as one shape,
    // the empty channel in the grid colour (the thermometer reads it from canvasBgColor: it draws no canvas),
    // a 40px tube at bulb radius 42, the mercury 5px inside the glass, a triangle at the reading, the value
    // 16px bold (spec 6.2: values 13 to 20px, 700; 20px in the proposal, too large in a normal card, Meher,
    // 15-Dec-2026) 12px under the bulb (Meher, 15-Dec-2026: "even closer"), the tube top 40px under the caption
    // block (66px in the proposal; Meher, 15-Dec-2026: "make it 40 or so"). No thmBulbRadius: with
    // useFlatGaugeFill the 4.3.0 core scales the bulb with the chart, radius 42 in a 700 x 590 chart, as the
    // proposal (Meher, 16-Dec-2026: the bulb did not scale when the chart was resized).
    // useFlatGaugeFill, the channel, the shape and the triangle are read by the 4.3.0 core; an older core
    // draws the mercury darkened, no glass, a 54px tube and no triangle. Scale as on the cylinder ("same flat
    // rules"): 20px from the tube (the proposal draws 12px, its triangle 7 x 10px against the ticks), ticks
    // 10px and 5px, labels 8px from them. Units are the chart's numberSuffix (" °C" in the proposal's
    // sample), not the theme's
    thermometer: Object.assign({
      thmFillColor: t.cylinderFill,
      thmGlassColor: t.cylinderGlass,
      useFlatGaugeFill: '1',
      showGaugeBorder: '1',
      gaugeBorderColor: t.xAxisLine,
      gaugeBorderAlpha: '100',
      gaugeBorderThickness: t.xAxisLineThickness,
      canvasBgColor: t.grid,
      canvasBgAlpha: '100',
      tickMarkDistance: '20',
      majorTMHeight: '10',
      minorTMHeight: '5',
      tickValueDistance: '6',
      valuePadding: '17',
      captionPadding: '40',
      majorTMNumber: '5',
      minorTMNumber: '4',
      showValues: '1',
      valueFontSize: '16',
      valueFontBold: '1',
      valueFontColor: t.title
    }, ticks),

    // 10.11 Bullet: value bar in the main colour, flat ranges, target in the text colour
    bullet: Object.assign({
      plotFillColor: t.palette[0],
      targetColor: t.text,
      gaugeFillMix: '{color}'
    }, ticks),

    // 10.12 Spark charts: highest point gain, lowest loss; open and close points in the line colour, which
    // is palette 1, the first base palette colour
    // 9.5 The spark line is a line stroke, 2.5px (engine 1px; Meher, 28-Nov-2026: QE4-36, BUG-0043/44)
    sparkline: Object.assign({
      lineThickness: t.lineThickness,
      highColor: t.gain,
      lowColor: t.loss,
      openColor: t.palette[0],
      closeColor: t.palette[0],
      // No text beside the line: open, close, high and low values off (Design, 15-Dec-2026; engine on).
      // A user who turns the high and low values back on gets the [ | ] around them in subtext (engine: no
      // fill, black; read by the 4.3.0 core; QE6-01)
      showOpenValue: '0',
      showCloseValue: '0',
      showHighLowValue: '0',
      highLowBracketColor: t.subtext
    }, spark),
    sparkcolumn: Object.assign({
      plotFillColor: t.palette[0],
      highColor: t.gain,
      lowColor: t.loss
    }, spark),
    // No score text beside the bars (Design, 15-Dec-2026; engine on); a user showValue 1 brings it back
    sparkwinloss: Object.assign({
      showValue: '0',
      winColor: t.gain,
      lossColor: t.loss,
      drawColor: t.neutral,
      scoreLessColor: t.neutral
    }, spark),

    // 10.3 Maps (theme key 'geo', applied to every map). Entities with a value but no colour stops shade
    // by value over the sequential scale (mapDataStops; an older core shows the middle stop, fillColor);
    // entities without a value take the no-data colour. Region border in the chart border colour (3.3), not
    // the card colour of spec 10.3: a region the legend slider hides keeps only its border, which then still
    // shows the region, as in candy (Meher, 14-Dec-2026, qe.13). On maps 'borderColor' is the region border
    // (the engine draws no chart frame from it).
    // Hover: the hovered region's own fill, brighter (plotHoverBrightness, read on maps by the 4.3.0 core;
    // an older core paints its default hover colour). Markers in the text colour with a card-coloured border,
    // so they stand out on the green regions
    geo: {
      fillColor: t.sequential3,
      nullEntityColor: t.mapNoData,
      borderColor: t.border,
      // 3.3 Chart border: maps draw their frame from the canvas border attributes, which base turns off
      // for the transparent cartesian canvas (3.2)
      showCanvasBorder: '1',
      canvasBorderColor: t.border,
      canvasBorderThickness: t.borderThickness,
      canvasBorderAlpha: t.borderAlpha,
      plotHoverBrightness: t.mapHoverBrightness,
      markerBgColor: t.text,
      markerBorderColor: t.background,
      markerConnColor: t.subtext,
      markerConnLabelBgColor: t.tooltipBg,
      markerConnLabelBorderColor: t.tooltipBorder
    },

    // 10.4 Treemap: 1px card-coloured gap between tiles, no label glow. Children cycle the palette
    // (usePaletteForChildren is read by the 4.3.0 core; QE6-14); with an older core a node without a colour
    // range takes the parent colour, here palette 1. Labels sit on the tiles, so they take the text colour, not
    // the axis-label colour (1.3:1 on palette 1 in dark); no outline from qe.13 (engine default, see base). The header line height
    // must fit the 13px label: at the engine's default 12 every label is dropped. The group labels ("All",
    // parent names) take their font from labelFont, not baseFont, else Verdana (fc-powercharts treemap
    // dataset, parsexAxisStyles fallback), so the Nova font is set here too (5.1, batch 2 fix)
    treemap: Object.assign({
      defaultParentBgColor: t.palette[0],
      labelFont: t.fontFamily,
      labelFontColor: t.text,
      parentLabelLineHeight: t.treemapLabelLineHeight,
      rangeOutBgColor: t.grid,
      plotBorderColor: t.background,
      labelGlow: '0',
      usePaletteForChildren: '1'
    }, toolbar),

    // 10.4 Sunburst: 1px card-coloured border. Children cycle the palette (usePaletteForChildren is read
    // by the 4.3.0 core; an older core repeats the parent colour; QE6-15); a user's colours still win
    sunburst: {
      showPlotBorder: '1',
      pieBorderColor: t.background,
      usePaletteForChildren: '1'
    },

    // Multi-level pie: 1px card-coloured border. 9.1 The hovered slice brightens (plotHoverBrightness in
    // base, read by the 4.3.0 core; an older core paints it one fixed colour, default orange)
    multilevelpie: {
      showPlotBorder: '1',
      pieBorderColor: t.background
    },

    // Drag-able line: anchors stay visible, they are the drag handles; styled as 11.3 points
    dragline: { lineThickness: t.lineThickness, anchorBgColor: 'inherit', anchorBorderColor: t.background },
    // Drag area: its anchors are the drag handles, so they stay visible at rest, as on the drag line chart
    // (code review, 13-Dec-2026)
    dragarea: { anchorBgColor: 'inherit', anchorBorderColor: t.background },

    // 10.10 Error bars, 1.5px in the axis-label colour; errorscatter reads the same lowest aliases
    errorBars: { errorBarColor: t.label, errorBarThickness: t.errorBarThickness },
    // 8.1 errorbar2d plot tooltip: the chart skips it while its crossline is on (read by the 4.3.0 core; E4)
    errorBarToolTip: { showErrorBarToolTip: '1' },
    // 10.16 Waterfall: rises gain, falls loss, sums neutral (2.5; sumColor is read by the 4.3.0 core,
    // QE6-16); connectors in subtext (engine default black). 9.1 Hover brightens each bar
    // (plotHoverBrightness in base)
    waterfall2d: Object.assign({
      positiveColor: t.gain,
      negativeColor: t.loss,
      sumColor: t.neutral,
      connectorColor: t.subtext
    }, crossBand),

    // 10.8 Kagi: rally gain, decline loss, line weight of 9.5
    kagi: Object.assign({ rallyColor: t.gain, declineColor: t.loss }, lines),

    // 10.8 Candlestick: bull gain, bear loss; the wick in the body colour at alpha 70, volume bars in palette 1,
    // not the neutral grey of spec 10.8 (QE, Meher, 14-Dec-2026, qe.13) (wick* and vPlotFill* are read by the
    // 4.3.0 core; an older core draws the wick in the border colour at full opacity and volume in the bull and
    // bear colours; QE6-17).
    // The crossline here reads the roll-over band aliases. 4.5 The price and volume axis titles read only
    // their own attributes (engine bold, text colour): 13px, normal (bold or normal only; 500 draws as
    // regular), subtext (QE4-21)
    candlestick: {
      bullFillColor: t.gain,
      bullBorderColor: t.gain,
      bearFillColor: t.loss,
      bearBorderColor: t.loss,
      wickColorSource: 'fill',
      wickAlpha: t.wickAlpha,
      vPlotFillColor: t.palette[0],
      vPlotFillAlpha: '100',
      rollOverBandColor: t.crossLineBand,
      rollOverBandAlpha: t.crossLineBandAlpha,
      pYAxisNameFontColor: t.subtext,
      pYAxisNameFontSize: t.axisTitleFontSize,
      pYAxisNameFontBold: '0',
      vYAxisNameFontColor: t.subtext,
      vYAxisNameFontSize: t.axisTitleFontSize,
      vYAxisNameFontBold: '0'
    },

    // 10.13 Radar: palette fill alpha 25 with the series outline so overlapping shapes stay readable; web
    // (rings, spokes, outer border) in the grid colour at 1px, alpha 100. Web background in the card colour
    // (3.2), so a radarFillColor the user sets still shows. 11.2 The radar value labels read only the
    // outCnvBaseFont* aliases (engine radar getSpecificyAxisConf), so they take the y value style there; trend
    // labels fall back to the same size, so they keep 13px as on other charts (QE6-35)
    radar: Object.assign({
      plotFillAlpha: t.radarFillAlpha,
      showPlotBorder: '1',
      radarFillColor: t.background,
      radarSpikeColor: t.grid,
      radarInLineAlpha: t.gridAlpha,
      radarBorderColor: t.grid,
      radarBorderThickness: t.gridThickness,
      outCnvBaseFontColor: t.subtext,
      outCnvBaseFontSize: t.yValueFontSize,
      trendValueFontSize: t.baseFontSize
    }, anchors),

    // 10.5 Sankey: palette nodes; links in the source node colour at alpha 35; legend at the bottom (11.5,
    // engine default right)
    sankey: { linkAlpha: t.linkAlpha, legendPosition: 'bottom' },

    // 10.5 Chord: solid palette nodes without outline (2.7); links and their border at alpha 35
    chord: {
      nodeAlpha: '100',
      showNodeBorder: '0',
      linkAlpha: t.linkAlpha,
      linkBorderAlpha: t.linkAlpha
    },

    // 10.7 Gantt: flat task bars (engine default is a gradient), grid lines in the grid colour, hover band
    // as the crossline band. Legend items carry no fill colour for the custom icon, which would draw them
    // black, so gantt keeps the engine icon
    gantt: Object.assign({
      taskBarFillMix: '{color}',
      gridBorderColor: t.grid,
      ganttLineColor: t.grid,
      hoverBandColor: t.crossLineBand,
      hoverBandAlpha: t.crossLineBandAlpha,
      drawCustomLegendIcon: '0'
    }, scroll),

    // 10.9 Box and whisker: solid palette boxes (Design, 15-Dec-2026; was alpha 30); median, whiskers and box
    // edges in the axis-label colour; mean palette 2, outliers palette 3; SD, QD and MD icons in the label
    // colour (engine black). 7.1 Legend as in the existing themes: the engine's two-tone icon at the engine's
    // size shows the upper and lower box colours of each series (Design, 15-Dec-2026)
    boxandwhisker2d: Object.assign({
      plotFillAlpha: t.boxAlpha,
      showDetailedLegend: '1',
      plotBorderColor: t.label,
      meanIconColor: t.palette[1],
      meanIconBorderColor: t.palette[1],
      outlierIconColor: t.palette[2],
      outlierIconBorderColor: t.palette[2],
      sdIconColor: t.label,
      sdIconBorderColor: t.label,
      qdIconColor: t.label,
      qdIconBorderColor: t.label,
      mdIconColor: t.label,
      mdIconBorderColor: t.label,
      // 7.5 Legend items sit on the card: no tinted item background (engine alpha 20; read by the 4.3.0
      // core, QE6-23)
      legendItemBgAlpha: '0'
    }, engineLegendIcon),

    // Radial bar: ticks and tick values in subtext (engine default black); tracks in radialBarTracks. 7.1 Circle
    // legend swatch (Meher, 28-Nov-2026: BUG-0049/50). Items past the last colour cycle the palette
    // (cyclePaletteColors is read by the 4.3.0 core, BUG-0047/48); with an older core they go unpainted
    radialbar: Object.assign({
      tickMarkColor: t.subtext,
      tickValueFontColor: t.subtext,
      cyclePaletteColors: '1'
    }, circle),

    // Multi-axis line: series checkboxes outlined and ticked in subtext (engine default blue) on the card
    // colour (engine white; checkBoxBgColor is read by the 4.3.0 core, QE6-34)
    multiaxisline: { checkBoxColor: t.subtext, checkBoxBgColor: t.background },

    // Select-scatter selection box in grid and subtext colours (engine defaults are light grey and white). Its
    // close button keeps the engine look, as in the existing themes: white, with the box border (R10636 39;
    // Catalin, 13-Dec-2026)
    selectscatter: {
      selectBorderColor: t.subtext,
      selectFillColor: t.grid
    }
  };
};

// Chart types grouped by the family blocks they take, in spread order.
// Batch 1 (WP-02): 2D cartesian, pie, scatter, bubble.
const chartTypes = (f) => [
  [['column2d', 'bar2d'], [f.single, f.crossBand]],
  [['line', 'spline'], [f.single, f.lines, f.crossLine]],
  [['area2d', 'splinearea'], [f.single, f.anchors, f.crossLine]],
  [['pareto2d'], [f.single, f.lines, f.crossBand, f.pareto]],
  [['pie2d'], [f.pie]],
  [['doughnut2d'], [f.doughnut]],
  [['mscolumn2d', 'msbar2d', 'stackedcolumn2d', 'stackedbar2d', 'msstackedcolumn2d', 'msstackedbar2d',
    'overlappedcolumn2d', 'overlappedbar2d'], [f.crossBand]],
  [['marimekko'], [f.crossBand, f.marimekko]],
  [['scrollcolumn2d', 'scrollbar2d', 'scrollstackedcolumn2d', 'scrollstackedbar2d', 'scrollmsstackedcolumn2d'],
    [f.crossBand, f.scroll]],
  [['msline', 'msspline', 'msstepline'], [f.lines, f.crossLine]],
  [['scrollline2d'], [f.lines, f.crossLine, f.scroll]],
  [['msarea', 'mssplinearea'], [f.anchors, f.crossLine, f.overlap]],
  [['stackedarea2d'], [f.anchors, f.crossLine]],
  [['scrollarea2d'], [f.anchors, f.crossLine, f.scroll, f.overlap]],
  [['mscombi2d', 'mscombidy2d'], [f.lines, f.crossBand, f.overlap, f.engineLegendIcon]],
  [['stackedcolumn2dline', 'stackedcolumn2dlinedy', 'msstackedcolumn2dlinedy', 'msstackedcolumn2dsplinedy'],
    [f.lines, f.crossBand, f.engineLegendIcon]],
  [['scrollcombi2d', 'scrollcombidy2d'], [f.lines, f.crossBand, f.scroll, f.overlap, f.engineLegendIcon]],
  [['scrollmsstackedcolumn2dlinedy'], [f.lines, f.crossBand, f.scroll, f.engineLegendIcon]],
  [['mssplinedy'], [f.lines, f.crossLine]],
  [['stackedarea2dlinedy'], [f.lines, f.crossLine, f.engineLegendIcon]],
  [['zoomline', 'zoomlinedy'], [f.zoomline]],
  [['scatter'], [f.scatter, f.scatterLine]],
  [['zoomscatter'], [f.scatter, f.toolbar]],
  [['bubble'], [f.bubble]],

  // Batch 2a (WP-03): 3D charts take the same blocks as their 2D twins (3.4)
  [['column3d', 'bar3d'], [f.single, f.crossBand]],
  [['pareto3d'], [f.single, f.lines, f.crossBand, f.pareto]],
  [['pie3d'], [f.pie3d]],
  [['doughnut3d'], [f.pie3d, f.doughnut3d]],
  [['mscolumn3d', 'msbar3d', 'stackedcolumn3d', 'stackedbar3d'], [f.crossBand]],
  [['mscombi3d', 'mscombidy3d'], [f.lines, f.crossBand, f.overlap, f.engineLegendIcon]],
  [['mscolumnline3d', 'mscolumn3dlinedy', 'stackedcolumn3dline', 'stackedcolumn3dlinedy'],
    [f.lines, f.crossBand, f.engineLegendIcon]],

  // Real-time charts take the blocks of their static twins, crossline included: the engine draws it on
  // real-time types only with crossLineInRealtime (4.3.0 core); an older core skips it
  [['realtimeline', 'realtimelinedy'], [f.lines, f.crossLine]],
  [['realtimearea'], [f.anchors, f.overlap, f.crossLine]],
  [['realtimestackedarea'], [f.anchors, f.crossLine]],
  [['realtimecolumn', 'realtimestackedcolumn'], [f.crossBand]],

  // Widgets
  [['angulargauge'], [f.angulargauge]],
  [['hlineargauge'], [f.hlineargauge]],
  [['hled', 'vled'], [f.led]],
  [['bulb'], [f.bulb]],
  [['cylinder'], [f.cylinder]],
  [['thermometer'], [f.thermometer]],
  [['hbullet', 'vbullet'], [f.bullet]],
  [['sparkline'], [f.sparkline]],
  [['sparkcolumn'], [f.sparkcolumn]],
  [['sparkwinloss'], [f.sparkwinloss]],
  [['funnel', 'pyramid'], [f.funnel]],

  // Batch 2b (WP-04): maps and PowerCharts. Cartesian ones take the blocks of their 2D twins; the engine
  // draws a crossline on every cartesian chart unless excluded, so each gets the band or line block
  [['geo'], [f.geo]],
  [['treemap'], [f.treemap]],
  [['sunburst'], [f.sunburst]],
  [['multilevelpie'], [f.multilevelpie]],
  [['logmscolumn2d', 'logstackedcolumn2d'], [f.crossBand]],
  [['inversemscolumn2d'], [f.crossBand, f.inverse]],
  [['logmsline'], [f.lines, f.crossLine]],
  [['inversemsline'], [f.lines, f.crossLine, f.inverse]],
  [['inversemsarea'], [f.anchors, f.crossLine, f.overlap, f.inverse]],
  [['multiaxisline'], [f.lines, f.crossLine, f.multiaxisline]],
  // Drag and select charts show a menu button; it takes the zoom toolbar colours (9.7)
  [['dragcolumn2d'], [f.crossBand, f.toolbar]],
  [['dragline'], [f.dragline, f.crossLine, f.toolbar]],
  [['dragarea'], [f.dragarea, f.crossLine, f.toolbar]],
  [['errorbar2d'], [f.crossBand, f.errorBars, f.errorBarToolTip]],
  // 8.1 The engine shows the errorline tooltip only where anchors are drawn; the shared anchors are drawn
  [['errorline'], [f.lines, f.crossLine, f.errorBars]],
  [['errorscatter'], [f.scatter, f.scatterLine, f.errorBars]],
  [['selectscatter'], [f.scatter, f.scatterLine, f.crossBand, f.selectscatter, f.toolbar]],
  [['waterfall2d'], [f.waterfall2d]],
  [['kagi'], [f.kagi, f.scroll]],
  [['candlestick'], [f.candlestick]],
  [['radar'], [f.radar]],
  [['sankey'], [f.sankey]],
  [['chord'], [f.chord]],
  [['gantt'], [f.gantt]],
  [['boxandwhisker2d'], [f.boxandwhisker2d]],
  [['radialbar'], [f.radialbar]],
  [['dragnode'], [f.toolbar]]
];

// Colour ranges, dials and trend points. The engine applies a theme array to the user's items by index,
// modulo its length, and never adds items, so these only colour bands and dials the user defines; a code
// or colour the user sets wins. Component and item keys must be lowercase: the engine lowercases user
// data before theming and matches these keys exactly.

// Band colours by value (PR #25 review, E18). The engine merges a theme array into the user's colour range
// items by list position and sorts the bands by value only after that, so a fixed array colours bands
// listed high to low in reverse. Colour ranges therefore use functions: the engine calls one per render with
// the user's colour range, and it ranks the items the way the chart's engine module will sort them and
// returns each item's token colour at the item's own list position. The functions only order token colours,
// with no colour maths, and read only their arguments, plus the chart's mapByCategory for the heatmap: the one
// exception to static theme values (D2, Meher, 26-Nov-2026; 01_plan/07_band_colours.md). An item the engine
// drops keeps the colour of its list position, as before.

// Number cleaning as the engine's number formatter does it without separators: null when not a number. The
// functions do not read the chart's inDecimalSeparator or inThousandSeparator, so limits written with those
// separators are read up to the separator (README, Known limits)
const cleanNumber = (value) => {
  const num = parseFloat(`${value}`);

  return isFinite(num) ? num : null;
};

// The user's colour range items; a single item may be given as an object
const rangeItems = (range) => {
  const color = range.color;

  if (Array.isArray(color)) {
    return color;
  }
  return color && typeof color === 'object' ? [color] : [];
};

// Rank of each list position in an engine-sorted list of { index }; empty for items the engine dropped
const ranksOf = (sorted) => sorted.reduce((ranks, item, rank) => {
  ranks[item.index] = rank;
  return ranks;
}, []);

// fc-core color-utils/color-bucket.js: gauges, LEDs, bulb, bullets, discrete heatmap and map ranges. Drops an
// item with neither limit, swaps a reversed pair, fills a missing limit from the range (else -Infinity,
// Infinity), then sorts by minvalue, then maxvalue, on the raw values. With byCategory (heatmap mapByCategory)
// the bucket keeps every coloured item instead, limits or not; after theming every item has a colour
const bucketRanks = (range, items, byCategory) => {
  const lower = cleanNumber(range.minvalue);
  const upper = cleanNumber(range.maxvalue);
  const bands = [];

  items.forEach((item, index) => {
    if (!item || !(byCategory || item.minvalue || item.maxvalue)) {
      return;
    }
    let min = item.minvalue;
    let max = item.maxvalue;

    if (min && max && +max < +min) {
      [min, max] = [max, min];
    }
    if (!min) {
      min = lower === null ? -Infinity : lower;
    } else if (!max) {
      max = upper === null ? Infinity : upper;
    }
    bands.push({ index, min, max });
  });
  bands.sort((a, b) => (+a.min === +b.min ? a.max - b.max : a.min - b.min));
  return ranksOf(bands);
};

// fc-core color-utils/color-gradient.js: the horizontal linear gauge. A missing minvalue takes the maxvalue;
// an item with neither is dropped unless it is the last; a reversed pair is swapped; then sorts by minvalue
const linearRanks = (range, items) => {
  const last = items.length - 1;
  const bands = [];

  items.forEach((item, index) => {
    if (!item) {
      return;
    }
    let min = cleanNumber(item.minvalue);
    const max = cleanNumber(item.maxvalue);

    if (min === null) {
      if (max === null && index !== last) {
        return;
      }
      min = max;
    }
    bands.push({ index, min: max !== null && min > max ? max : min });
  });
  bands.sort((a, b) => a.min - b.min);
  return ranksOf(bands);
};

// fc-core color-utils/colorrange.js, gradient legend: heatmap and maps with gradient on. The items count only
// when one has a maxvalue; sorts by maxvalue, then skips the items without a number
const gradientRanks = (range, items) => {
  if (!items.some((item) => item && item.maxvalue)) {
    return [];
  }
  const stops = items.map((item, index) => ({
    index,
    max: item && item.maxvalue ? cleanNumber(item.maxvalue) : item && item.maxvalue
  }));

  stops.sort((m, n) => m.max - n.max);
  return ranksOf(stops.filter((stop) => !isNaN(parseInt(stop.max, 10))));
};

// Theme items for the user's items: colourAt(rank), or colourAt(list position) for an item the engine drops;
// an empty item where skip says so. None with no user items: the 4.3.0 theme engine adds stops a function
// returns to a colour range without any (a lone item was dropped before)
// colourAt also gets the number of ranked items, for scales spread over the user's items
const itemsByValue = (range, ranker, colourAt, skip) => {
  const items = rangeItems(range);

  if (!items.length) {
    return [];
  }
  const ranks = ranker(range, items);
  const count = ranks.filter((rank) => rank !== undefined).length;

  return items.map((item, i) => (skip && skip(item) ? {} : { code: colourAt(i in ranks ? ranks[i] : i, count) }));
};

// Colours by rank, starting again after the last (D3, Meher, 26-Nov-2026)
const cycle = (colours) => (rank) => colours[rank % colours.length];

// 10.1 Traffic-light bands from the lowest band up, in any list order: gain, neutral, loss on angular and
// linear gauges (QE, Meher, 14-Dec-2026) and on LEDs, so hled reads green, grey, red from left to right and
// vled from bottom to top (QE, Meher, 14-Dec-2026, qe.13). A gauge with two bands shows the first two; from the
// fourth band up the palette in order, palette 1 first, starting again after the last (R10636 21 to 25;
// Catalin and Meher, 13-Dec-2026)
const trafficThenPalette = (lights, t) => (rank) => (rank < 3 ? lights[rank] : t.palette[(rank - 3) % t.palette.length]);
const trafficBands = (t, ranker) => (index, range) => ({
  color: itemsByValue(range || {}, ranker, trafficThenPalette([t.gain, t.neutral, t.loss], t))
});

// 10.1, 2.2 Bulb: the main colour (palette 1) for every band the user did not colour (R10636 26, 27; Meher,
// 13-Dec-2026). A user colour on a band wins. Without a colour range the engine draws #CCCCCC, as in every
// theme: it reads only a list of bands, and a theme cannot add one to a chart without (README, Known limits)
const bulbBands = (t) => (index, range) => ({
  color: itemsByValue(range || {}, bucketRanks, () => t.palette[0])
});

// 10.11 Bullet ranges, from the lowest up, in any list order
const bulletRanges = (t) => (index, range) => ({
  color: itemsByValue(range || {}, bucketRanks, cycle([t.bulletRange1, t.bulletRange2, t.bulletRange3]))
});

// 10.1 Needle in the text colour, no border
const dials = (t) => ({ dial: { bgcolor: t.text, borderthickness: '0' } });

// 11.3 Gauge trend points read as annotation, like trend lines
const trendPoints = (t) => ({ point: { color: t.subtext, bordercolor: t.subtext } });

// The user's data of the chart the engine calls a theme function on, through its public getJSONData; empty
// when there is no chart
const userData = (chart) => {
  try {
    return (chart && typeof chart.getJSONData === 'function' && chart.getJSONData()) || {};
  } catch (e) {
    return {};
  }
};

// The chart's mapByCategory; off when there is no chart or no such attribute. Attribute names are matched in
// any case
const mapsByCategory = (chart) => {
  const attrs = userData(chart).chart || {};
  const key = Object.keys(attrs).find((name) => name.toLowerCase() === 'mapbycategory');

  return Boolean(key && Number(attrs[key]));
};

// Gradient legend or discrete bands, as the engine decides for each chart (fc-core colorrange.js). A heatmap
// with mapByCategory on draws discrete bands from color-bucket.js even with gradient on, and its bucket keeps
// items without limits (PR #28 review); the map legend does not read mapByCategory
const heatmapMode = (range, chart) => {
  if (mapsByCategory(chart)) {
    return (r, items) => bucketRanks(r, items, true);
  }
  return Boolean(range.gradient) && range.gradient !== '0' ? gradientRanks : bucketRanks;
};
const mapMode = (range) => (range.gradient && Number(range.gradient) ? gradientRanks : bucketRanks);

// An item the user coloured: its 'color' or 'code' must win in both modes, and the gradient legend reads
// 'code' before 'color', so the theme sets nothing on it (PR #26 review)
const userColoured = (item) => Boolean(item && (item.color || item.code));

// 2.10 Sequential scale for heatmap and map colour ranges: start colour, then stops by value for the user's
// items, in any list order. Never 'gradient' here: it would turn a user's discrete ranges into a gradient,
// and on a map without a colour range it would shade every region from black. A theme 'code' alone leaves
// such a map unchanged. Maps: a user with fewer than four stops gets the lower part of the scale; in a
// discrete range the lowest band takes the second stop; from the fifth item up the top stop repeats. Heatmap
// (spread): the user's items spread over steps 2 to 5, so the start takes step 1 and the highest item always
// takes step 5, whatever the number of items (R10636 33; Meher, 13-Dec-2026): 1 item takes step 5; 2 take 3,
// 5; 3 take 2, 4, 5; 4 take 2 to 5; more repeat steps
const sequentialColours = (t, range, ranker, spread) => {
  const stops = [t.sequential2, t.sequential3, t.sequential4, t.sequential5];
  const top = stops.length;
  const spreadAt = (rank, count) => stops[Math.min(top, Math.max(1, Math.round((rank + 1) * top / Math.max(count, 1)))) - 1];
  const fixedAt = (rank) => stops[Math.min(rank, top - 1)];
  const stopAt = spread ? spreadAt : fixedAt;

  return {
    code: t.sequential1,
    color: itemsByValue(range, ranker, stopAt, userColoured)
  };
};

// 10.3, 2.10 A map whose colour range has no stops and no start colour (none at all, or only keys such as
// gradient or labels): a gradient over its data, the start colour at the lowest value (the user's minValue
// when set), the four stops evenly up to the highest (Meher, 14-Dec-2026); the 4.3.0 theme engine adds the
// stops (an older core drops them and draws every region in the fill colour); the user's own range keys win.
// None for a user fillColor or entityFillColor, which the map then shows on every region with a value, for a
// range with gradient 0, when every region with a value has its own colour, nor for fewer than two values. Values are read as plain numbers (see cleanNumber)
const mapDataStops = (t, chart, range) => {
  const data = userData(chart);
  const attrs = data.chart || data.map || {};
  const items = (Array.isArray(data.data) ? data.data : []).filter((item) => item && cleanNumber(item.value) !== null);

  if (userAttr(attrs, 'fillcolor') || userAttr(attrs, 'entityfillcolor') || userAttr(range, 'gradient') === '0' ||
    items.every((item) => userAttr(item, 'color'))) {
    return null;
  }
  const values = items.map((item) => cleanNumber(item.value));
  const userLow = cleanNumber(userAttr(range, 'minvalue'));
  const low = userLow === null ? Math.min.apply(null, values) : userLow;
  const high = Math.max.apply(null, values);

  if (!(values.length > 1 && high > low)) {
    return null;
  }
  const stops = [t.sequential2, t.sequential3, t.sequential4, t.sequential5];

  return {
    gradient: '1',
    minvalue: String(low),
    code: t.sequential1,
    color: stops.map((code, i) => ({ maxvalue: String(low + (high - low) * (i + 1) / stops.length), code }))
  };
};

// The engine calls the function on the chart instance (this), read for mapByCategory, and for a range
// without stops or start colour, by noRange
const sequentialRange = (t, rankerFor, noRange) => function sequentialScale (index, colorRange) {
  const range = colorRange || {};
  const own = noRange && !rangeItems(range).length && !userAttr(range, 'code') && noRange(t, this, range);

  return own || sequentialColours(t, range, rankerFor(range, this));
};

// The lowest and highest data values of a heatmap, as the engine reads them for a range without limits
const dataExtremes = (chart) => {
  const values = [];

  (userData(chart).dataset || []).forEach((dataset) => {
    ((dataset && dataset.data) || []).forEach((point) => {
      const value = cleanNumber(point && point.value);

      value !== null && values.push(value);
    });
  });
  return values;
};

// The engine's limits for a range without minvalue or maxvalue: 0 and 100 with mapByPercent, else the data
const fallbackLimits = (range, chart) => (Number(range.mapbypercent) ? [0, 100] : dataExtremes(chart));

// Whether a heatmap colour range runs from below zero to above zero: its limits and its items' limits, plus
// the data where the range sets no limit (the engine's own fallback; 0 and 100 with mapByPercent). Off with
// mapByCategory, whose items are categories, not values
const crossesZero = (range, items, chart) => {
  if (mapsByCategory(chart)) {
    return false;
  }
  const values = [range.minvalue, range.maxvalue];

  items.forEach((item) => item && values.push(item.minvalue, item.maxvalue));
  const limits = values.map(cleanNumber).filter((value) => value !== null);

  if (cleanNumber(range.minvalue) === null || cleanNumber(range.maxvalue) === null) {
    Array.prototype.push.apply(limits, fallbackLimits(range, chart));
  }
  return limits.length > 0 && Math.min.apply(null, limits) < 0 && Math.max.apply(null, limits) > 0;
};

// Where a gradient starts: the range's minvalue, else the engine's fallback (0 with mapByPercent, else the
// lowest data value); null when there is none
const gradientFloor = (range, chart) => {
  const lower = cleanNumber(range.minvalue);
  const values = lower === null ? fallbackLimits(range, chart) : [lower];

  return values.length ? Math.min.apply(null, values) : null;
};

// 2.11 Diverging scale for a heatmap range that crosses zero (R10636 34; Meher, 13-Dec-2026): loss below
// zero, neutral at zero, gain above. The start (gradient) and the lowest band take loss, as does a gradient
// stop at or below the start, and the highest item gain; an item at zero, or a band around it, neutral;
// others the midway stops. The spec's 5 colours are the midpoints of loss, neutral and gain, so the engine's
// own blend between stops draws them. A band takes the limits the engine draws it with (color-bucket.js): a
// limit it reads as missing, a number 0 included, comes from the range. The theme only colours the user's
// items, so a gradient without a stop at 0 shows a blend at zero (README, Known limits)
const divergingColours = (t, range, items, ranker, gradient, floor) => {
  const ranks = ranker(range, items);
  const last = ranks.filter((rank) => rank !== undefined).length - 1;
  const lower = cleanNumber(range.minvalue);
  const upper = cleanNumber(range.maxvalue);

  const colourOf = (item, rank) => {
    let min;
    let max;

    if (gradient) {
      min = max = cleanNumber(item.maxvalue);
    } else {
      min = item.minvalue;
      max = item.maxvalue;
      if (min && max && +max < +min) {
        [min, max] = [max, min];
      }
      min = min ? cleanNumber(min) : (lower === null ? -Infinity : lower);
      max = max ? cleanNumber(max) : (upper === null ? Infinity : upper);
    }
    if (max !== null && max <= 0) {
      if (min === 0 && max === 0) {
        return t.neutral;
      }
      return rank === 0 && (!gradient || (floor !== null && max <= floor)) ? t.loss : t.diverging2;
    }
    if (min !== null && min >= 0) {
      return rank === last ? t.gain : t.diverging4;
    }
    return t.neutral;
  };

  return {
    code: t.loss,
    color: items.map((item, i) => (userColoured(item) || !item ? {} : { code: colourOf(item, ranks[i]) }))
  };
};

// 10.2 Heatmap: the diverging scale when the range crosses zero, else the sequential scale
const heatmapRange = (t) => function heatmapScale (index, colorRange) {
  const range = colorRange || {};
  const items = rangeItems(range);
  const ranker = heatmapMode(range, this);

  if (items.length && crossesZero(range, items, this)) {
    const gradient = ranker === gradientRanks;

    return divergingColours(t, range, items, ranker, gradient, gradient ? gradientFloor(range, this) : null);
  }
  return sequentialColours(t, range, ranker, true);
};

// 10.7 Gantt panels: headers in the gantt header colour, process and data-table cells on the card, task bars
// in palette 1 without border (2.7), milestones palette 3, connectors in subtext. Set at the component
// level, so a user's value on a component or on one item still wins
const ganttParts = (t) => ({
  categories: { bgcolor: t.ganttHeader },
  processes: { bgcolor: t.background, headerbgcolor: t.ganttHeader },
  datatable: { bgcolor: t.background, headerbgcolor: t.ganttHeader },
  tasks: { color: t.palette[0], showborder: '0' },
  milestones: { milestone: { color: t.palette[2] } },
  connectors: { color: t.subtext }
});

// Radial bar track in the grid colour, opaque; per item, because a chart-level track colour would beat a
// user's per-item one
const radialBarTracks = (t) => ({ trackfillcolor: t.grid, trackalpha: '100' });

// 4.1 Multi-axis line: the engine draws each axis's grid lines in that axis's colour; grid colour instead
const axisGrid = (t) => ({ divlinecolor: t.grid });

// 10.14 Drag node connectors in subtext (engine default orange); nodes take the palette as in base
const nodeConnectors = (t) => ({ color: t.subtext });

// 10.14 Drag node hover: the node colour 10% darker in light, 10% lighter in dark (pre-baked nodeHover tokens),
// border in the same colour (engine: a 70% lighter fill and a #666666 ring). The engine keeps the hover look
// while a node is dragged, its selected state (R10636 35; Catalin and Meher, 13-Dec-2026). By dataset index,
// the palette order of the node colours. A user colour comes first: with the user's paletteColors, a chart
// hover colour, or a colour or hover colour on the dataset or on any of its nodes, the theme sets no hover
// colour and the engine derives it; a user chart plotBorderHoverColor keeps its place over the border.
// The engine calls the function on the chart instance (this)
const nodeHover = (t) => function nodeHoverColour (index) {
  let data = {};

  try {
    data = (this && typeof this.getJSONData === 'function' && this.getJSONData()) || {};
  } catch (e) {
    data = {};
  }
  const attrs = data.chart || {};
  const dataset = (Array.isArray(data.dataset) && data.dataset[index || 0]) || {};
  const nodes = Array.isArray(dataset.data) ? dataset.data : [];
  const userColoured = [dataset].concat(nodes).some((item) => userAttr(item, 'color') || userAttr(item, 'hovercolor'));

  if (userColoured || userAttr(attrs, 'palettecolors') || userAttr(attrs, 'plotfillhovercolor')) {
    return {};
  }
  const colour = t.nodeHover[(index || 0) % t.nodeHover.length];

  return userAttr(attrs, 'plotborderhovercolor') ? { hoverColor: colour } : { hoverColor: colour, borderHoverColor: colour };
};

// 7.1 Combination charts: the engine draws the short lines either side of a line series' legend icon in the
// dataset's own color, else black, which the nova-dark card hides (R10636 8 to 12; Meher, 13-Dec-2026). Each
// series gets its palette colour by dataset index, the colour the engine already gives it, so the plot does
// not change; picked from the user's paletteColors when set. A user colour comes first: a dataset color wins
// over the theme, and with a chart lineColor or plotFillColor the theme sets none. Only top-level datasets
// reach the legend; lines in a lineset keep black stubs. The engine calls the function on the chart (this)
const COMBI_SERIES = ['mscombi2d', 'mscombidy2d', 'mscombi3d', 'mscombidy3d', 'scrollcombi2d', 'scrollcombidy2d',
  'mscolumnline3d', 'mscolumn3dlinedy', 'stackedcolumn2dline', 'stackedcolumn3dline', 'stackedcolumn2dlinedy',
  'stackedcolumn3dlinedy', 'stackedarea2dlinedy'];
const combiSeries = (t) => function combiSeriesColour (index) {
  let data = {};

  try {
    data = (this && typeof this.getJSONData === 'function' && this.getJSONData()) || {};
  } catch (e) {
    data = {};
  }
  const attrs = data.chart || {};

  if (userAttr(attrs, 'linecolor') || userAttr(attrs, 'plotfillcolor')) {
    return {};
  }
  const userList = (userAttr(attrs, 'palettecolors') || '').split(',').map((item) => item.trim()).filter(Boolean);
  const list = userList.length ? userList : t.palette;

  return { color: list[(index || 0) % list.length] };
};

// User values over Nova values (Batch 7 R01, R13; Meher, 04-Dec-2026: user JS API > user JSON > theme >
// engine). Each chart type's chart component is a function: the theme engine calls it with the user's chart
// attributes (lower-cased, before the theme is merged; again after setChartAttribute). It only copies the
// user's own values over Nova's: no colour maths, no new attribute, no engine change. Without a user
// baseFontColor or paletteColors it returns the same object as before. base.chart stays an object: a function
// there sends FusionTime down the engine's timeseries path, which replaces the user's chart object.

// Text colours a user baseFontColor reaches, as CSS color on body reaches every text without its own colour
const TEXT_COLOUR_KEY = /(fontcolor|labelcolor|valuecolor|^tooltipcolor)$/i;

// A user attribute, by any letter case; undefined when unset or blank
const userAttr = (attrs, name) => {
  const key = Object.keys(attrs || {}).find((k) => k.toLowerCase() === name);
  const value = key === undefined ? undefined : attrs[key];
  return value === undefined || value === null || String(value).trim() === '' ? undefined : String(value);
};

// R13 Gain and loss charts paint by meaning (10.8, 10.16); a user paletteColors takes their place: waterfall
// falls back to the engine's colour per bar (the palette), kagi and candlestick, which never read the
// palette, take its first two colours for rise and fall
const userPaletteRoles = {
  waterfall2d: (chart) => {
    delete chart.positiveColor;
    delete chart.negativeColor;
    delete chart.sumColor;
  },
  kagi: (chart, palette) => {
    chart.rallyColor = palette[0];
    chart.declineColor = palette[1] || palette[0];
  },
  candlestick: (chart, palette) => {
    chart.bullFillColor = chart.bullBorderColor = palette[0];
    chart.bearFillColor = chart.bearBorderColor = palette[1] || palette[0];
  }
};

// 6.3 Marimekko with segment values a user shows: no chip behind any value (QE4-02, BUG-0029/31). The engine
// only applies the alpha to a chip colour that is set, so the colours stay; a user who sets a chip colour also
// sets valueBgAlpha or valueBorderAlpha to see it. Without the chip the percent values sit on the bottom
// series, palette 1, so they take the on-palette-1 text colour (2.9); size and radius as the base
const plainMarimekko = (t) => ({
  valueFontColor: t.onPalette1,
  valueBgColor: t.background,
  valueBgAlpha: '0',
  valueBorderColor: t.background,
  valueBorderAlpha: '0'
});
const CHIP_ONLY = ['valueFontSize', 'valueBorderThickness', 'valueBorderRadius', 'valueBorderPadding'];

// The keys in lower case, as the engine stores chart attributes. A chart function must return them so: the
// engine then also walks the returned keys on the chart object, and adds an empty object for each one it does
// not find there, so a camel-case key leaves an empty object beside its value (the treemap then fails to draw)
const lowerKeys = (values) => Object.keys(values).reduce((out, key) => {
  out[key.toLowerCase()] = values[key];
  return out;
}, {});

// Pareto charts: their anchors carry the line colour as a hex (the pareto line throws on 'inherit')
const PARETO = ['pareto2d', 'pareto3d'];

// The engine leaves out base.chart for a chart type whose chart component is a function, so the function
// returns base and type values together, the same values the engine merged from the two objects before
// plain: the values a user showValues 1 swaps in (marimekko only)
const userFirstChart = (baseChart, typeChart, type, plain) => {
  const nova = Object.assign({}, baseChart, typeChart);
  // Nova's text colours on this chart type; baseFontColor itself excluded
  const textKeys = Object.keys(nova).filter((key) => key !== 'baseFontColor' && TEXT_COLOUR_KEY.test(key));
  const byPalette = userPaletteRoles[type];

  return function novaChart (index, attrs) {
    const colour = userAttr(attrs, 'basefontcolor');
    const palette = byPalette && (userAttr(attrs, 'palettecolors') || '').split(',')
      .map((item) => item.trim()).filter(Boolean);
    // 9.2, 9.3 A user drawAnchors 1 shows the anchors at rest: Nova's anchorAlpha 0 is left out (code review,
    // Meher "Fix all", 13-Dec-2026)
    const anchorsShown = nova.anchorAlpha === '0' && Number(userAttr(attrs, 'drawanchors')) === 1;
    // Pareto hover anchors take a user lineColor, as Nova's take Nova's line colour
    const lineColour = PARETO.indexOf(type) !== -1 ? userAttr(attrs, 'linecolor') : undefined;
    // 10.20 A user use3DLighting 1 on the thermometer gets the lit gauge: Nova's flat mode is left out (code
    // review, Meher, 15-Dec-2026)
    const lit = nova.useFlatGaugeFill === '1' && type === 'thermometer' &&
      Number(userAttr(attrs, 'use3dlighting')) === 1;
    // 6.3 Marimekko segment values a user shows: no chips (10.19, Meher, 15-Dec-2026)
    const plainValues = type === 'marimekko' && Number(userAttr(attrs, 'showvalues')) === 1;
    if (!colour && !(palette && palette.length) && !anchorsShown && !lineColour && !lit && !plainValues) {
      return lowerKeys(nova);
    }
    const chart = Object.assign({}, nova);
    if (plainValues) {
      CHIP_ONLY.forEach((key) => {
        delete chart[key];
      });
      Object.assign(chart, plain);
    }
    if (anchorsShown) {
      delete chart.anchorAlpha;
    }
    if (lit) {
      delete chart.useFlatGaugeFill;
    }
    if (lineColour) {
      chart.anchorBgColor = lineColour;
    }
    if (colour) {
      // R01 The user's baseFontColor over Nova's text colours; a text colour the user sets still wins, as
      // the engine keeps user values over theme values. Trend values fall back to the trend line colour
      // before baseFontColor, so they take it too unless the user sets the trend line colour
      textKeys.forEach((key) => {
        chart[key] = colour;
      });
      if (!userAttr(attrs, 'trendlinecolor')) {
        chart.trendValueFontColor = colour;
      }
    }
    if (palette && palette.length) {
      byPalette(chart, palette);
    }
    return lowerKeys(chart);
  };
};

// Per-series values the engine cannot inherit from paletteColors; applied by dataset index, modulo 12.
// They follow the Nova palette, not colours a user sets: the engine has no working 'inherit' here
// (scatter parses the anchor fill before the series colour; bubble border has no inherit at all).
// Trade-off: a dataset value outranks the chart level, so a chart-level anchorBgColor (scatter) or
// plotBorderColor (bubble) is ignored on Nova; set it on the dataset instead. Spec 11.3 and 11.4 win
const scatterSeries = (t) => t.palette.map((color) => ({ anchorBgColor: color }));
const bubbleSeries = (t) => t.palette.map((color) => ({ plotBorderColor: color }));

// 11.3 Zoom scatter hover point in its point colour at alpha 100: the engine fills it from the hover colour,
// else from anchorBgColor, white in every palette (R10636 13). A user hover colour comes first (Meher,
// 13-Dec-2026): the engine reads a dataset value before the chart's, so with a hoverColor or
// plotFillHoverColor on the chart or the dataset the theme sets none. Otherwise the hover colour is the
// point's own colour, looked up as the engine looks up the point fill (zoomscatter dataset): the dataset's
// anchorBgColor, its color, the chart's anchorBgColor, then the palette colour by dataset index (the user's
// paletteColors when set, else Nova's); a user colour is picked, never changed (code review, Meher,
// 13-Dec-2026). The engine calls the function on the chart instance (this). The hover radius stays the anchor
// radius: the engine does not read anchorHoverRadius here
const zoomScatterHover = (t) => function zoomScatterHoverColour (index) {
  const data = userData(this);
  const attrs = data.chart || {};
  const position = index || 0;
  const dataset = (Array.isArray(data.dataset) && data.dataset[position]) || {};
  const hoverSet = (from) => userAttr(from, 'hovercolor') || userAttr(from, 'plotfillhovercolor');

  if (hoverSet(attrs) || hoverSet(dataset)) {
    return {};
  }
  const userPalette = (userAttr(attrs, 'palettecolors') || '').split(',').map((item) => item.trim()).filter(Boolean);
  const palette = userPalette.length ? userPalette : t.palette;
  const userColour = userAttr(dataset, 'anchorbgcolor') || userAttr(dataset, 'color') || userAttr(attrs, 'anchorbgcolor');

  return { hoverColor: userColour ? userColour.split(',')[0].trim() : palette[position % palette.length] };
};

// 11.3 Trend lines dashed 4-4 on scatter charts; a theme object applies to every line a user defines
// and adds nothing to a chart without trend lines
const dashedTrendLines = (t) => ({
  line: { dashed: '1', dashLen: t.trendlineDash, dashGap: t.trendlineDash }
});

// 11.1 Annotations read as commentary in axis-label text. Size and colour are set per group, so a
// user's group or item values still win; the engine has one group colour for text and lines, so lines
// take the label colour, not subtext. Lines keep the engine's 2px: thickness exists only per item, and
// there it also switches on borders for every rectangle, circle and polygon.
// Attached to each chart type, never to base: the engine copies a base component into every FusionTime
// chart, and FusionTime fails to render when it finds an annotations block it did not build
const NO_ANNOTATIONS = ['base', 'timeseries'];
const annotationDefaults = (t) => ({
  groups: {
    fontSize: t.annotationFontSize,
    color: t.label
  }
});

// FusionTime (chart type 'timeseries') is themed with style objects, not chart attributes.
// Spec 10.15: it inherits sections 2 to 9 and maps 1:1 to the line chart treatment; navigator 11.6,
// range selector 11.7, calendar 10.17.
// Rules the engine sets:
//   - SVG parts take 'fill' and 'stroke'; the engine drops 'color' on SVG text. HTML parts (tooltip, the
//     custom range popup and its calendar) take CSS properties
//   - a zero must be the string '0': the theme engine turns a number 0 into an empty value
//   - top-level keys are lowercase; 'xaxis' stays an object, because the engine creates missing top-level
//     components and FusionTime fails on the wrong shape. 'datamarker' is the one array key: the 4.3.0 core
//     skips the object it leaves on a chart without data markers (R10636 40, 41); an older core fails on it
//   - chart.style.text is the fallback for every text; it replaces the light text FusionTime draws on its
//     dark tags, so those tags are set here as well
//   - FusionTime does not read baseFont and has its own font (Helvetica first). chart.style.text names the
//     Nova font (5.1) and every SVG text and popup control falls back to it; the tooltip and the popup
//     surfaces do not, and the calendar container forces the FusionTime font, so those name it
//     themselves. Weights follow 5.6: 900 caption, 500 label texts, 700 tooltip values and the stacked
//     tooltip's Total row; the legend keeps the engine weight
//   - every style object is built fresh where it is used (the helpers below are functions): the theme
//     engine keeps one object for a repeated reference and writes a user's override into it, so a shared
//     object would spread that override to every key that uses it
const timeseries = (t) => {
  const px = (value) => `${value}px`;
  const text = (size, fill) => ({ 'font-size': size, fill });
  // 5.6 500 for labels: subtitle, axis titles, axis labels, range buttons, date range text (C3)
  const labelText = (size, fill) => Object.assign(text(size, fill), { 'font-weight': t.timeLabelWeight });

  // 9.1 Hover brightens (the 4.3.0 core draws brightness() as an SVG filter, for every browser); full
  // opacity, so the engine does not dim the plot as well
  const brighten = () => `brightness(${t.timePlotHoverBrightness})`;
  const hover = () => ({ filter: brighten(), opacity: '1' });
  // the resting plot names the filter too: on mouse out the engine applies the resting style, and a value
  // missing from it would keep the hover brightness
  const resting = (extra) => Object.assign({ filter: 'none' }, extra);
  // 9.3 No anchor dot on hover either: the crossline and the tooltip carry the hover (the engine draws a
  // dot at the hovered point; FT3-13)
  const hiddenAnchor = () => ({ opacity: '0' });
  const anchors = () => ({
    anchor: { 'stroke-width': '0' },
    'anchor:hover': hiddenAnchor(),
    'anchor:highlight': hiddenAnchor()
  });
  // 9.5 Line weight
  const line = () => ({ style: Object.assign({ plot: { 'stroke-width': t.lineThickness } }, anchors()) });
  // 2.6 Areas overlap in FusionTime, so they take the overlap alpha; 9.5, 10.15 the top line of an area is a
  // line, 2.5px (engine 2px; FT3-18)
  const area = () => ({
    style: Object.assign({
      area: { 'fill-opacity': t.timeAreaOpacity },
      line: { 'stroke-width': t.lineThickness }
    }, anchors())
  });
  const column = () => ({ style: { plot: resting(), 'plot:hover': hover(), 'plot:highlight': hover() } });
  // 2.3, 2.4 Candlestick and OHLC: bull gain, bear loss (engine defaults are white and black)
  const bullBear = (extra) => ({
    style: Object.assign({
      bull: resting({ fill: t.gain, stroke: t.gain }),
      bear: resting({ fill: t.loss, stroke: t.loss }),
      // 10.8 Wick at alpha 70: the bull-wick and bear-wick keys are read by the 4.3.0 core (FT3-19); an older
      // core draws the wick at full alpha
      'bull-wick': { 'stroke-opacity': t.timeWickOpacity },
      'bear-wick': { 'stroke-opacity': t.timeWickOpacity },
      'bull:hover': hover(),
      'bear:hover': hover(),
      'bull:highlight': hover(),
      'bear:highlight': hover()
    }, extra)
  });

  // 4.4 ticks, 4.5 axis title
  const axisTitle = () => labelText(t.axisTitleFontSize, t.subtext);
  const tick = () => ({ stroke: t.subtext, 'stroke-width': t.tickThickness });
  const gridLine = () => ({ stroke: t.grid, 'stroke-width': t.gridThickness });

  // 11.7 Range buttons: transparent pill, filled when active
  const pill = (opacity) => ({ fill: t.grid, 'fill-opacity': opacity, r: px(t.rangePillRadius) });
  const rangeText = (fill) => labelText(t.rangeButtonFontSize, fill);

  // 8.1, 8.2 Tooltip surface, shared by the custom range popup, its inputs and the calendar
  // The popup container defaults to Verdana in the engine, so the surface names the font
  const surface = () => ({
    'background-color': t.tooltipBg,
    border: `${px(t.tooltipBorderThickness)} solid ${t.tooltipBorder}`,
    'font-family': t.fontFamily
  });
  const field = () => Object.assign({ color: t.text }, surface());
  // 5.1 Apply and Cancel at the 12px floor (engine 11px; FT3-21)
  const popupButtonSize = () => px(t.timeSmallFontSize);
  // 2.9 Apply text on palette 1: the card colour in dark (8.0:1), the text colour in light (4.5:1; white was
  // 3.44:1; Meher, 28-Nov-2026: FT3-22)
  const applyButton = () => ({
    color: t.onPalette1,
    'background-color': t.palette[0],
    border: 'none',
    'font-size': popupButtonSize()
  });
  // 10.17 Calendar cells; 5.1 dates and weekday names at the 12px floor (the calendar sets 11px on its
  // container, which the cells inherit; FT3-21)
  const calendarCell = (extra) => Object.assign({
    'background-color': t.tooltipBg,
    color: t.label,
    'font-family': t.fontFamily,
    'font-size': px(t.timeSmallFontSize),
    border: 'none'
  }, extra);
  const calendarHeaderText = () => ({ color: t.title, 'font-family': t.fontFamily });
  // 10.17 Calendar frame and background as the tooltip. The calendar's own rule comes later in the page,
  // with a grey frame and a white background that shows as a 1px rim around the dates, so both need a
  // literal !important in the CSS. Written '\\!important': a plain trailing '!important' is the theme
  // engine's priority flag, which it strips. The 4.3.0 core keeps the escaped form and its calendar
  // background is no longer !important; an older core turns it into '!imporant', and the calendar keeps
  // its grey frame and white background
  const calendarFrame = () => Object.assign(surface(), {
    'background-color': `${t.tooltipBg} \\!important`,
    border: `${px(t.tooltipBorderThickness)} solid ${t.tooltipBorder} \\!important`
  });

  return {
    // 5.2, 5.4 Title 900, subtitle 500 (engine bold and normal; FT3-01, FT3-02)
    caption: { style: { text: Object.assign(text(t.titleFontSize, t.title), { 'font-weight': t.timeTitleWeight }) } },
    subcaption: { style: { text: labelText(t.subtitleFontSize, t.subtext) } },

    // The palette (2.1) reaches FusionTime from base.chart
    chart: {
      // 9.6 Navigator scroll bar without buttons (the 4.3.0 core reads it with navigator.scrollbar.height)
      scrollShowButtons: '0',
      style: {
        // 5.1, 5.3 Base font and text colour
        text: { 'font-family': t.fontFamily, fill: t.text },
        // 3.1 Chart background; 3.3 chart border, drawn inside the chart by the 4.3.0 core (an older core
        // centres it on the edge, so half of it is cut off). The 18px radius is the chart attribute
        // borderRadius, as in FusionCharts, not a theme value
        background: { fill: t.background, stroke: t.border, 'stroke-width': t.borderThickness },
        // 3.2 Transparent canvas, so it shows whatever chart background is set; no canvas border, which
        // would draw beside the y axis and around the navigator: the x axis draws its own line (4.3)
        canvas: { 'fill-opacity': '0', 'stroke-width': '0' }
      }
    },

    // 4.9 Crossline: 1px line in the grid colour; value tags as small tooltips. 5.1 Tag text at the 12px
    // floor (engine 10px; Meher, 28-Nov-2026: FT3-14). The engine fills each y-value tag with its series
    // colour, so that text takes the text colour that reads on the palette (FT3-15)
    crossline: {
      style: {
        line: { stroke: t.grid, 'stroke-width': t.gridThickness, opacity: '1' },
        label: { fill: t.text, 'font-size': t.timeSmallFontSize },
        'horizontal-label': { fill: t.valueTagText },
        tag: { fill: t.tooltipBg, stroke: t.tooltipBorder },
        // 9.4 Band behind the hovered period, under the 1px line (read by the 4.3.0 core; FT3-12)
        'vertical-band': { fill: t.crossLineBand, 'fill-opacity': t.timeCrossLineBandOpacity, stroke: 'none' }
      }
    },

    // 8.1 to 8.4 Tooltip (HTML, so the spec's two padding values fit). 8.4: the title (header, the time)
    // 13px/700 (R02, deviation from the spec's 15px) and the value in the text colour, the series label
    // muted; the 4.3.0 core applies the header style and reads 'label' and 'value'
    tooltip: {
      style: {
        container: Object.assign({
          opacity: '1',
          'border-radius': px(t.tooltipBorderRadius),
          padding: t.timeTooltipPadding
        }, surface()),
        text: { 'font-family': t.fontFamily, 'font-size': px(t.tooltipFontSize), color: t.text },
        header: {
          'font-family': t.fontFamily,
          'font-size': px(t.tooltipTitleFontSize),
          'font-weight': t.tooltipTitleWeight,
          color: t.text,
          padding: '0px'
        },
        // The stacked tooltip's Total row ('Total: <sum>', one text in the body) in the value style, 13px/700
        // (engine 400; Meher, 29-Nov-2026: FT3-24); series rows keep their own label and value styles
        body: {
          padding: '0px',
          'font-size': px(t.tooltipFontSize),
          'font-weight': t.tooltipValueWeight,
          color: t.text
        },
        label: { color: t.tooltipLabel, 'font-weight': t.tooltipLabelWeight },
        value: { color: t.text, 'font-weight': t.tooltipValueWeight },
        // 8.4 Rows of the series not under the cursor at full opacity (engine 0.5; FT3-23); the candlestick
        // series line in the label style; the stacked Total row as a label and value row (all read by the
        // 4.3.0 core)
        dimmed: { opacity: '1' },
        series: { color: t.tooltipLabel, 'font-weight': t.tooltipLabelWeight },
        'total-label': { color: t.tooltipLabel, 'font-weight': t.tooltipLabelWeight },
        'total-value': { color: t.text, 'font-weight': t.tooltipValueWeight }
      }
    },

    // 11.6 Navigator. The selected window ('mask') is the main colour at alpha 12 with a 1px border;
    // handles are small tooltips; the area outside the window is dimmed with the chart background at
    // alpha 60 ('mask-outside' is read by the 4.3.0 core). The engine has no separate style for the
    // preview series (it follows the line and area styles), so that stays as drawn
    navigator: {
      // 9.6 Flat 8px scroll bar without buttons: with the height set, the 4.3.0 core draws no button space
      // when the chart sets scrollShowButtons 0 (QE6-32). An older core keeps its 18px bar and end gaps, so
      // the buttons, their arrows and the thumb grip are also drawn fully transparent (FT3-10)
      scrollbar: {
        height: t.navigatorScrollHeight,
        style: {
          track: { fill: t.scrollTrack, stroke: t.scrollTrack },
          scroller: { fill: t.scrollThumb, stroke: t.scrollThumb },
          grip: { stroke: t.subtext, opacity: '0' },
          button: { fill: t.scrollTrack, stroke: t.scrollTrack, opacity: '0' },
          arrow: { fill: t.subtext, opacity: '0' }
        }
      },
      window: {
        style: {
          mask: {
            fill: t.palette[0],
            'fill-opacity': t.navigatorWindowOpacity,
            stroke: t.palette[0],
            'stroke-width': t.navigatorBorderThickness
          },
          'mask-outside': { fill: t.background, 'fill-opacity': t.navigatorOutsideOpacity },
          handle: { fill: t.zoomButton, stroke: t.zoomIcon, 'stroke-width': t.navigatorBorderThickness },
          'handle-grip': { stroke: t.zoomIcon },
          label: { fill: t.text },
          'label-background': { fill: t.tooltipBg, stroke: t.tooltipBorder }
        }
      },
      // 11.2, 11.6 Navigator time labels as the axis values, 12px subtext 500 (read by the 4.3.0 core;
      // engine 11px grey; QE6-33)
      xAxis: { style: { label: labelText(t.yValueFontSize, t.subtext) } },
      // 11.6 Preview series at alpha 40: lines and area fills (read by the 4.3.0 core, navigator.plotconfig;
      // an older core draws them like the main plot)
      plotconfig: {
        generic: {
          style: {
            plot: { 'stroke-opacity': t.navigatorPreviewOpacity },
            area: { 'fill-opacity': t.navigatorPreviewOpacity }
          }
        }
      }
    },

    extensions: {
      // 11.7 Preset range buttons: 12px, subtext on a transparent pill; active in the title colour on a
      // grid-coloured pill, without the engine's underline ('button-underline' is read by the 4.3.0 core)
      standardRangeSelector: {
        style: {
          'button-text': rangeText(t.subtext),
          'button-text:hover': rangeText(t.title),
          'button-text:active': rangeText(t.title),
          'button-background': pill('0'),
          'button-background:hover': pill('0'),
          'button-background:active': pill('1'),
          'button-underline': { 'stroke-opacity': '0' },
          separator: { stroke: t.grid, 'stroke-width': t.gridThickness }
        }
      },
      // 11.7 Custom range: the date button in label text; popup and inputs as the tooltip; 10.17 calendar,
      // selected date text in the main colour. Calendar styles go through these cal-* keys: the engine never
      // uses theme-named CSS classes (fc-cal-*-<theme>)
      customRangeSelector: {
        style: {
          // 5.6 Date range text 500 (engine 600; FT3-08)
          'title-text': { fill: t.label, 'font-weight': t.timeLabelWeight },
          'title-text:hover': { fill: t.title, 'font-weight': t.timeLabelWeight },
          'title-text:active': { fill: t.title, 'font-weight': t.timeLabelWeight },
          'title-icon': { fill: t.subtext },
          'title-icon:hover': { fill: t.title },
          'title-icon:active': { fill: t.title },
          container: surface(),
          label: { color: t.subtext },
          // 8.2 Date inputs take the tooltip radius (engine 7px; Meher, 28-Nov-2026: inputs only, FT3-20)
          input: Object.assign(field(), { 'border-radius': px(t.tooltipBorderRadius) }),
          select: field(),
          'button-apply': applyButton(),
          // 9.1 Hover brightens, as on columns and candles (an HTML button, so a CSS filter)
          'button-apply:hover': { filter: brighten() },
          'button-cancel': {
            color: t.subtext,
            'background-color': t.tooltipBg,
            border: 'none',
            'font-size': popupButtonSize()
          },
          'button-cancel:hover': { color: t.title },
          'cal-container': calendarFrame(),
          'cal-header': Object.assign({ 'background-color': t.grid }, calendarHeaderText()),
          'cal-headername': calendarHeaderText(),
          'cal-yearname': calendarHeaderText(),
          'cal-nav': { color: t.subtext },
          'cal-navprev': { color: t.subtext },
          'cal-navnext': { color: t.subtext },
          'cal-navinactive': { color: t.subtext },
          'cal-days': calendarCell({ color: t.subtext }),
          'cal-weekend': { 'background-color': t.tooltipBg },
          'cal-date': calendarCell(),
          'cal-date:hover': calendarCell({ 'background-color': t.grid, color: t.title }),
          'cal-disableddate': calendarCell({ color: t.subtext }),
          // 10.17 Selected date: its text in the main colour against the label grey of the other dates
          'cal-selecteddate': calendarCell({ color: t.palette[0] })
        }
      }
    },

    // 7.3 Legend text; the swatch follows the base legend attributes. 11.5 Bottom, centred: FusionTime puts
    // the legend at the bottom and starts it on the left unless alignment is 'middle'
    legend: {
      position: 'bottom',
      alignment: 'middle',
      style: { text: text(t.legendFontSize, t.label) }
    },

    xaxis: {
      // 11.1 Time markers read as annotation: subtext marker and line, label text 12px/500 (engine 10px and
      // 11px, normal; R10636 40, 41). The single-day marker box is a callout box, the tooltip surface (8.1,
      // 8.2) with a 1px border; its notch and line keep the marker colour. The line stays subtext on hover,
      // spec 11.1 lines (QE retest of 40, 41 on 4.3.0-qe.13). One item styles every marker
      timemarker: [{
        style: {
          marker: { fill: t.subtext, stroke: t.subtext },
          'marker:hover': { fill: t.label, stroke: t.label },
          'marker-box': { fill: t.tooltipBg, stroke: t.tooltipBorder, 'stroke-width': px(t.tooltipBorderThickness) },
          'marker-box:hover': { fill: t.tooltipBg, stroke: t.subtext },
          'marker-notch': { fill: t.subtext, stroke: t.subtext },
          'marker-notch:hover': { fill: t.label, stroke: t.label },
          'marker-line': { stroke: t.subtext },
          'marker-line:hover': { stroke: t.subtext },
          text: labelText(px(t.annotationFontSize), t.label),
          'text:hover': { fill: t.title }
        }
      }],
      // 4.1 grid (navigator only; the main canvas has no vertical grid), 4.4 ticks, 11.2 labels;
      // 4.3 x-axis line under the plot ('line' turns it on in the 4.3.0 core)
      style: {
        line: { stroke: t.xAxisLine, 'stroke-width': t.xAxisLineThickness },
        title: axisTitle(),
        'grid-line': gridLine(),
        'tick-mark-major': tick(),
        'tick-mark-minor': Object.assign({ opacity: t.timeMinorTickOpacity }, tick()),
        // 11.2 Every x label 13px/500 in the x label colour (engine: minor labels 11px in the y value
        // colour, all 400; FT3-03)
        'label-major': labelText(t.xLabelFontSize, t.label),
        'label-minor': labelText(t.xLabelFontSize, t.label),
        'label-context': labelText(t.xLabelFontSize, t.label)
      }
    },

    // One style per plot type; stacked and grouped plots use their base type
    plotconfig: {
      line: line(),
      'step-line': line(),
      'smooth-line': line(),
      area: area(),
      'step-area': area(),
      'smooth-area': area(),
      'area-range': area(),
      column: column(),
      'column-range': column(),
      // 10.8 Volume bars in palette 1, not the neutral grey of spec 10.8 (QE, Meher, 14-Dec-2026, qe.13): the
      // volume key is read by the 4.3.0 core (QE R10636 42, 43; Meher, 14-Dec-2026), in the plot, navigator,
      // legend and tooltip; a user paletteColors takes its place; an older core draws the volume in the first
      // palette colour
      candlestick: bullBear({ volume: { fill: t.palette[0] } }),
      ohlc: bullBear()
    },

    // 4.1 grid, 4.4 ticks, 4.5 title, 11.2 values; one item styles every y-axis
    yaxis: [{
      style: {
        title: axisTitle(),
        'tick-mark': tick(),
        'grid-line': gridLine(),
        // 11.2 y values 12px/500 (engine 400; FT3-04)
        label: labelText(t.yValueFontSize, t.subtext)
      },
      // 11.1 Reference lines read as annotation, never a series colour: 1px subtext line and end circle (engine
      // red #B70000), label 12px/500 (R10636 40, 41). The engine shows the label on hover and draws the line at
      // 40% at rest. On a y-axis without reference lines this leaves an object, which the engine skips
      referenceline: [{
        style: {
          marker: { fill: t.subtext, stroke: t.subtext, 'stroke-width': t.gridThickness },
          text: labelText(px(t.annotationFontSize), t.label)
        }
      }]
    }],

    // 11.1 Data marker text 12px/500 in the label colour (engine white, normal; R10636 40, 41). Needs the 4.3.0
    // core: an older core fails on this key when a chart has no data markers
    datamarker: [{
      style: { text: labelText(px(t.annotationFontSize), t.label) }
    }]
  };
};

// Builds a theme object from one resolved token set (see tokens.js).
// Runs once when the module loads; the returned object holds static values only.
// nova-light and nova-dark both come from here, so they cannot differ in structure.
const createNovaTheme = (name, t) => {
  const f = families(t);
  const theme = {
    base: {
      // 9.7 The export button (exportEnabled) on every chart takes the zoom toolbar colours; zoom buttons load
      // fixed state colours over these (engine), the export button does not (Meher, 28-Nov-2026: qe.1 #9)
      chart: Object.assign({
        // 2.1, 2.6 to 2.8 Palette, flat fill, no plot border, no shadow or 3D lighting. No spaces in the
        // list: radial bar splits paletteColors on ',' without trimming
        paletteColors: t.palette.join(','),
        plotFillAlpha: t.plotFillAlpha,
        usePlotGradientColor: '0',
        showPlotBorder: '0',
        showShadow: '0',
        use3DLighting: '0',

        // 3.1 Chart background
        bgColor: t.background,
        bgAlpha: t.backgroundAlpha,

        // 3.2 Transparent canvas
        canvasBgAlpha: '0',
        showCanvasBorder: '0',

        // 3.3 Chart border
        showBorder: '1',
        borderColor: t.border,
        borderThickness: t.borderThickness,
        borderAlpha: t.borderAlpha,

        // 3.4 3D canvas base: a flat slab in the grid colour (canvasBaseFlat is read by the 4.3.0 core; an
        // older core shades its top and side faces; QE6-31)
        canvasBaseFlat: '1',
        canvasBaseColor: t.grid,
        canvasBaseDepth: t.canvasBaseDepth,
        canvasBgDepth: t.canvasBgDepth,

        // 4.1, 4.2 Grid lines, no zebra bands
        divLineColor: t.grid,
        divLineAlpha: t.gridAlpha,
        divLineThickness: t.gridThickness,
        divLineIsDashed: '0',
        showAlternateHGridColor: '0',
        showAlternateVGridColor: '0',

        // 4.3 X-axis line
        showXAxisLine: '1',
        xAxisLineColor: t.xAxisLine,
        xAxisLineThickness: t.xAxisLineThickness,

        // 4.5 Axis titles
        xAxisNameFontColor: t.subtext,
        yAxisNameFontColor: t.subtext,
        sYAxisNameFontColor: t.subtext,
        xAxisNameFontSize: t.axisTitleFontSize,
        yAxisNameFontSize: t.axisTitleFontSize,
        sYAxisNameFontSize: t.axisTitleFontSize,
        xAxisNameFontBold: '0',
        yAxisNameFontBold: '0',
        sYAxisNameFontBold: '0',
        // 5.6 Axis titles 500 (read by the 4.3.0 core; QE6-10 to QE6-13)
        axisNameFontWeight: t.timeLabelWeight,

        // 5.1, 5.3 Base font
        baseFont: t.fontFamily,
        baseFontSize: t.baseFontSize,
        baseFontColor: t.text,

        // 5.4 Title (bold) and subtitle
        captionFontColor: t.title,
        captionFontSize: t.titleFontSize,
        captionFontBold: '1',
        subCaptionFontColor: t.subtext,
        subCaptionFontSize: t.subtitleFontSize,
        subCaptionFontBold: '0',
        // 5.6 Title 900, subtitle 500 (read by the 4.3.0 core; an older core draws bold and normal)
        captionFontWeight: t.timeTitleWeight,
        subCaptionFontWeight: t.timeLabelWeight,

        // 11.2 Axis labels and values
        labelFontColor: t.label,
        labelFontSize: t.xLabelFontSize,
        yAxisValueFontColor: t.subtext,
        yAxisValueFontSize: t.yValueFontSize,
        sYAxisValueFontColor: t.subtext,
        sYAxisValueFontSize: t.yValueFontSize,
        // 5.6 Axis labels, values and gauge tick values 500 (read by the 4.3.0 core)
        labelFontWeight: t.timeLabelWeight,
        // Trend values on the value side get a column of their own past the axis values, so they never
        // overlap them, on dual-axis charts too (read by the 4.3.0 core; QE6-25)
        trendValuesOutsideLabels: '1',

        // 6.1, 6.2 Values hidden by default; styled when shown (bold)
        showValues: '0',
        valueFontColor: t.text,
        valueFontBold: '1',

        // 7.3, 7.5, 7.6 Legend text, container, scroll
        legendItemFontColor: t.label,
        legendItemFontSize: t.legendFontSize,
        legendItemFontBold: '0',
        legendBgAlpha: '0',
        legendBorderAlpha: '0',
        legendShadow: '0',
        legendScrollBgColor: t.scrollTrack,
        legendScrollBarColor: t.scrollThumb,
        // Gradient legend (heatmap, maps, treemap): scale line in the grid colour, slider in card and
        // subtext colours (engine defaults are cream and grey); background and border off as above
        legendScaleLineColor: t.grid,
        legendPointerColor: t.background,
        legendPointerBorderColor: t.subtext,

        // Real-time message logger (QE R10636 29; Meher, 14-Dec-2026): the log box in the tooltip colour; with the
        // log colour set by a theme, the 4.3.0 core writes the log's text, titles and links in baseFontColor (the
        // text colour), errors stay red; an older core keeps black text and green titles, unreadable in nova-dark
        messageLogColor: t.tooltipBg,

        // 8.1 to 8.4 Tooltip
        toolTipBgColor: t.tooltipBg,
        toolTipBgAlpha: t.tooltipBgAlpha,
        toolTipColor: t.text,
        toolTipBorderColor: t.tooltipBorder,
        toolTipBorderThickness: t.tooltipBorderThickness,
        toolTipBorderAlpha: t.tooltipBorderAlpha,
        toolTipBorderRadius: t.tooltipBorderRadius,
        toolTipPadding: t.tooltipPadding,
        showToolTipShadow: '1',
        // 8.2 Shadow (QE6-07); 8.4 title 13px/700 (R02, spec 15px), series label 13px/500 muted, value
        // 13px/700 (QE6-09).
        // The 4.3.0 core reads these; an older core draws its own shadow and one text style
        toolTipShadowColor: '#000000',
        toolTipShadowAlpha: t.tooltipShadowAlpha,
        toolTipShadowXOffset: '0',
        toolTipShadowYOffset: t.tooltipShadowYOffset,
        toolTipShadowBlur: t.tooltipShadowBlur,
        toolTipTitleFontSize: t.tooltipTitleFontSize,
        toolTipTitleFontWeight: t.tooltipTitleWeight,
        toolTipLabelColor: t.tooltipLabel,
        toolTipLabelFontSize: t.tooltipFontSize,
        toolTipLabelFontWeight: t.tooltipLabelWeight,
        toolTipValueColor: t.text,
        toolTipValueFontSize: t.tooltipFontSize,
        toolTipValueFontWeight: t.tooltipValueWeight,
        // 8.4 Rows of the series not under the cursor in the shared tooltip take the tooltip label colour
        // (engine default #AAAAAA; Meher, 28-Nov-2026: BUG-0033/34)
        toolTipGrayOutColor: t.tooltipLabel,

        // 4.9 Vertical separators (vLines) in the grid colour, 1px; the engine cannot draw them on hover only.
        // The label box takes the card colour without a border: the engine ignores vLineLabelBgAlpha, so the
        // box cannot be transparent (engine default white box, unreadable on dark; Meher, 28-Nov-2026: qe.1 #8)
        vLineColor: t.grid,
        vLineAlpha: t.gridAlpha,
        vLineThickness: t.gridThickness,
        vLineLabelBgColor: t.background,
        showVLineLabelBorder: '0',

        // 4.6 Spacing. No bottom margin: the engine's own, as in every theme, keeps the room it leaves for the
        // trial mark at the foot of the chart (37px on most charts); 24px drew content over the mark (QE,
        // Meher, 14-Dec-2026)
        chartTopMargin: t.chartMargin,
        chartRightMargin: t.chartMargin,
        chartLeftMargin: t.chartMargin,
        captionPadding: t.captionPadding,
        xAxisNamePadding: t.axisNamePadding,
        yAxisNamePadding: t.axisNamePadding,
        sYAxisNamePadding: t.axisNamePadding,
        labelPadding: t.labelPadding,
        yAxisValuesPadding: t.labelPadding,
        legendPadding: t.legendPadding,

        // 4.7 Long labels: labelDisplay is not set, so the engine default (auto) applies, as in the existing
        // themes. Stagger put every category chart on two rows, short labels too, and made streaming labels
        // on real-time charts switch rows on every update (Meher, 16-Nov-2026)

        // 7.1, 7.2, 11.5 Legend swatch: square, borderless, 12px; pie, scatter and bubble switch to a circle.
        // The engine scales its default glyphs by the same value, so a chart with drawCustomLegendIcon 0
        // shows them at about 17px
        drawCustomLegendIcon: '1',
        legendIconSides: '4',
        legendIconBorderThickness: '0',
        legendIconScale: t.legendSquareScale,
        // 11.5 32px between legend items, FusionTime included, and 8px from swatch to label, both measured
        // to the visible swatch (read by the 4.3.0 core). Wrapped rows flow item by item, so every gap is
        // 32px, and each row is centred (QE6-22, QE6-23)
        legendItemGap: t.legendItemGap,
        legendIconTextGap: t.legendIconTextGap,
        legendItemFlow: '1',
        legendRowAlignment: 'center',
        // 7.1 Bottom, centred: Nova keeps the engine default (`alignLegendWithCanvas` 1), so the legend
        // centres on the canvas under the caption, as in every other theme (Batch 9.1 C04, Meher 08-Dec-2026)
        // 7.2 Swatches stay fully filled; without this they take the plot alpha (bubble 60, areas 70)
        legendIconBgAlpha: '100',

        // 9.1 Hover: the hovered plot at 108% brightness (read by the 4.3.0 core; an older core lightens it
        // 30% toward white; QE6-27)
        showHoverEffect: '1',
        plotHoverBrightness: t.plotHoverBrightness,

        // 2.9 Text drawn on a series colour (values in stacked bars, pie, sunburst and sankey labels,
        // heatmap values, map labels, treemap labels): no outline, the engine default (Meher, 14-Dec-2026,
        // qe.13: the white outline reads as a stroke). Below 4.5:1 on some series colours (spec 2F8), e.g. the
        // dark text colour on the lighter map greens in nova-dark; a user textOutline: '1' turns it on

        // 5.1, 5.3 "No data to display" message in the Nova font and text colour on the card, also for series
        // that exist but hold no data (read by the 4.3.0 core; an older core draws Verdana grey on white)
        dataEmptyMessageFont: t.fontFamily,
        dataEmptyMessageFontSize: t.baseFontSize,
        dataEmptyMessageColor: t.text,
        dataEmptyMessageShowBackground: '1',
        dataEmptyMessageOnEmptySeries: '1',

        // 11.3 Trend lines in subtext colour
        trendlineColor: t.subtext,
        trendlineThickness: t.trendlineThickness
      }, f.toolbar)
    }
  };

  chartTypes(f).forEach(([keys, blocks]) => {
    keys.forEach((key) => {
      theme[key] = { chart: userFirstChart(theme.base.chart, Object.assign({}, ...blocks), key, plainMarimekko(t)) };
    });
  });
  // Scatter charts that need the per-series fill (11.3); zoom scatter fills each series from its own colour,
  // after a chart-level anchorBgColor, so it takes trend lines only
  const perSeriesFill = ['scatter', 'errorscatter', 'selectscatter'];
  perSeriesFill.concat('zoomscatter').forEach((key) => {
    theme[key].trendlines = dashedTrendLines(t);
    theme[key].vtrendlines = dashedTrendLines(t);
  });
  perSeriesFill.forEach((key) => {
    theme[key].dataset = scatterSeries(t);
  });
  theme.zoomscatter.dataset = zoomScatterHover(t);
  theme.bubble.dataset = bubbleSeries(t);

  ['hled', 'vled'].forEach((key) => {
    theme[key].colorrange = trafficBands(t, bucketRanks);
  });
  theme.angulargauge.colorrange = trafficBands(t, bucketRanks);
  theme.bulb.colorrange = bulbBands(t);
  theme.hlineargauge.colorrange = trafficBands(t, linearRanks);
  ['hbullet', 'vbullet'].forEach((key) => {
    theme[key].colorrange = bulletRanges(t);
  });
  ['angulargauge', 'hlineargauge'].forEach((key) => {
    theme[key].trendpoints = trendPoints(t);
  });
  // Never set 'pointers' here: the angular gauge reads a pointers component in place of its dials, and a
  // theme key creates the component even when the user has none
  theme.angulargauge.dials = dials(t);

  // 10.2 Heatmap cells come only from the user's colour range; the engine draws a cell outside it white
  // The heatmap has no chart block of its own; its chart function carries the base values (R01)
  theme.heatmap = {
    chart: userFirstChart(theme.base.chart, {}, 'heatmap'),
    colorrange: heatmapRange(t)
  };
  theme.geo.colorrange = sequentialRange(t, mapMode, mapDataStops);
  Object.assign(theme.gantt, ganttParts(t));
  theme.radialbar.data = radialBarTracks(t);
  theme.multiaxisline.axis = axisGrid(t);
  theme.dragnode.connectors = nodeConnectors(t);
  theme.dragnode.dataset = nodeHover(t);
  COMBI_SERIES.forEach((key) => {
    theme[key].dataset = combiSeries(t);
  });

  theme.timeseries = timeseries(t);

  Object.keys(theme).filter((key) => NO_ANNOTATIONS.indexOf(key) === -1).forEach((key) => {
    theme[key].annotations = annotationDefaults(t);
  });

  return { name, theme };
};

/*
 Nova Light Theme v0.1
 FusionCharts JavaScript Library

 Copyright FusionCharts, Inc.
 License Information at <http://www.fusioncharts.com/license>
*/

// Values live in shared/nova/tokens.js; never add colours here.
const themeObject = createNovaTheme('nova-light', tokens.light);

var index = {
  extension: themeObject,
  name: 'novaLightTheme',
  type: 'theme'
};

export default index;
