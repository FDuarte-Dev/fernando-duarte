import * as c from './courses';
import type { Degree } from './types';

export const DEGREES: Degree[] = [
  {
    id: 'ist-bsc',
    level: 'Bachelor’s degree',
    field: 'Computer Science and Engineering',
    institution: 'Instituto Superior Técnico',
    location: 'Lisbon, Portugal',
    start: '2014-09',
    end: '2018-07',
    curriculum: [
      c.FP, c.IAC, c.IAED, c.LP, c.SO, c.ASA, c.IPM, c.BD, c.CG, c.IA,
      c.OC, c.PO, c.ES, c.SD, c.RC, c.AMS, c.COMP, c.AL, c.MD, c.MO,
      c.CDI_I, c.EO, c.TC, c.CDI_II, c.PE, c.ACED, c.IEI, c.GES, c.CS,
    ],
  },
];
