import { MEASURE_WEIGHT_PER_MARKET } from './measure-book';

/** Plan §3.2: measuring spends at most half of the tab's ~600 weight a minute. */
const MEASURE_WEIGHT_PER_MINUTE = 300;
/** Between the start of one market's measurement and the next. */
export const MEASURE_GAP_MS = (60_000 * MEASURE_WEIGHT_PER_MARKET) / MEASURE_WEIGHT_PER_MINUTE;
