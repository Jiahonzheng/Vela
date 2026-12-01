export { iconMarkup, registerIcon } from './chunk-53P2W3VN.js';
export { BarStore, CachingDataFeed, DARK_THEME, DataControl, DrawingToolbar, DrawingsControl, LIGHT_THEME, MarksControl, MultiProviderFeed, NativeRenderer, RendererControl, ReplayControl, TypedEventBus, Vela, registerTheme, registeredThemes, resolveTheme, sharedBarStore } from './chunk-WAJWQORU.js';
export { ACCENT, ACCENT_BRIGHT, BEARISH, BORDER_FIELDS, BULLISH, CATEGORICAL, CHIP_PLATE, CONTEXT_MENU_BUILTIN_ORDER, CROSSHAIR, CalloutBase, ClockCorrection, DEFAULT_PANEL_MAX_WIDTH, DEFAULT_PANEL_MIN_WIDTH, DEFAULT_PANEL_WIDTH, Drawing, DrawingStore, FILL_FIELDS, FibLevels, FibRatios, GlyphStamp, HIGHLIGHT, HarmonicPattern, INFO, INVALID, LINE_FIELDS, MARKER, NEUTRAL, OVERRIDABLE_TOPBAR_IDS, PatternDrawing, PinnedLabel, RadialFib, SERIES_LINE, SESSION_OFF, SESSION_POST, SESSION_PRE, SIDEBAR_DEFAULT_BOTTOM, SIDEBAR_DEFAULT_TOP, SLATE, SLATE_DEEP, SecondClock, SegmentDrawing, ShapeDrawing, TEXT_FIELDS, TRADE_EXIT, TRADE_LONG, TRADE_SHORT, TwoPointLine, UnknownDrawing, VALID, WARNING, buildToolbar, categoricalColor, chartType, chartTypes, clampPanelWidth, clockCorrection, composeSidebar, createDrawing, defaultToolbar, defineDrawing, deserializeDrawing, distToPolyline, distToSegment, drawingActions, drawingTypes, extendRay, getDrawingType, getNativeIndicator, handleAt, hitShapes, inputDeltas, inputVisible, isBuiltinDrawingType, isNewerBar, isSameBar, legendActions, legendCallouts, lineValueAt, nativeIndicatorDescriptors, nativeIndicatorTypes, normalizeSettingsRow, onDrawingTypesChange, pointInBox, pointInCircle, pointInPolygon, priceStyleApplies, registerChartType, registerDefaultEngine, registerDrawingAction, registerDrawingGroup, registerDrawingType, registerLegendAction, registerLegendCallout, registerNativeIndicator, registerRendererDefaults, registerRendererLayer, registerSeriesAdapter, registerShellDefaults, registerSidePanel, registerStatePersistence, registerSymbolRanking, registerWidgetAction, registerWidgetAttachment, rendererDefaults, rendererLayers, resolveEngines, reviveDrawing, seriesAdapters, seriesInScale, seriesShownOn, settingsRowValueKeys, shapeContext, shapesBounds, shellDefaults, shownPriceStyle, sidePanels, stableSeriesId, statePersistenceHandlers, symbolRanking, tickerModifierIds, topbarActionOverride, unregisterChartType, unregisterDefaultEngine, unregisterDrawingAction, unregisterDrawingGroup, unregisterDrawingType, unregisterLegendAction, unregisterLegendCallout, unregisterNativeIndicator, unregisterRendererDefaults, unregisterRendererLayer, unregisterSeriesAdapter, unregisterShellDefaults, unregisterSidePanel, unregisterStatePersistence, unregisterWidgetAction, unregisterWidgetAttachment, usableShapes, widgetActions, widgetAttachments } from './chunk-TJPE5FCH.js';
export { createTranslator, msg, registerLocale, registeredLocales, withValues } from './chunk-QFAGOXE7.js';
export { DataUnavailableError, isDataUnavailableError, isTickTimeframe, isVariableDurationTimeframe, parseTickTimeframe, timeframeToMs } from './chunk-MZKXDQ4O.js';
export { checkTheme, createTheme } from '@luxalgo/vela-ui/theme';

// src/core/replayTicks.ts
function lowerTimeframeTicks(chart, timeframe) {
  return async (bar, { end, signal }) => {
    const { symbol, session } = chart.market;
    const resolved = symbol ? chart.data.resolve(symbol) : null;
    const provider = resolved ? chart.data.providerInstance(resolved.provider) : void 0;
    if (!resolved || !provider) return [];
    const bars = await provider.getBars(resolved.ticker, timeframe, { from: bar.time, to: end - 1, ...session ? { session } : {} });
    if (signal.aborted) return [];
    return barsToTicks(bars.filter((b) => b.time >= bar.time && b.time < end));
  };
}
function barsToTicks(bars) {
  return bars.map((b) => ({
    price: b.close,
    open: b.open,
    high: b.high,
    low: b.low,
    ...b.volume === void 0 ? {} : { volume: b.volume }
  }));
}

export { barsToTicks, lowerTimeframeTicks };
