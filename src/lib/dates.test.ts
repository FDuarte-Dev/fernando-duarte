import { formatDuration, formatMonth, formatRange } from './dates';

describe('formatMonth', () => {
  it('formats a year-month as a short month and year', () => {
    expect(formatMonth('2022-06')).toBe('Jun 2022');
    expect(formatMonth('2014-09')).toBe('Sep 2014');
  });
});

describe('formatRange', () => {
  it('shows both ends of a finished period', () => {
    expect(formatRange('2020-10', '2022-05')).toBe('Oct 2020 – May 2022');
  });

  it('marks an open-ended period as present', () => {
    expect(formatRange('2022-06')).toBe('Jun 2022 – Present');
  });
});

describe('formatDuration', () => {
  it('combines years and months', () => {
    expect(formatDuration('2020-10', '2022-05')).toBe('1 yr 7 mos');
  });

  it('omits zero months', () => {
    expect(formatDuration('2018-08', '2020-08')).toBe('2 yrs');
  });

  it('runs open-ended periods up to the given date', () => {
    expect(formatDuration('2022-06', undefined, new Date(2026, 11, 3))).toBe('4 yrs 6 mos');
  });

  it('never reports less than a month', () => {
    expect(formatDuration('2024-01', '2024-01')).toBe('1 mo');
  });
});
