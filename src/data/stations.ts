export type StationMarker = 'station' | 'change';

export type LineId = 'a' | 'night';

export interface StationTag {
  label: string;
  i18nKey: string;
  className?: string;
}

export interface StationLine {
  id: LineId;
  badgeText: string;
  name: string;
  nameKey: string;
  firstBus: string;
  lastBus: string;
}

export interface StationInfo {
  id: string;
  name: string;
  nameKey: string;
  sub: string;
  subKey: string;
  desc: string;
  descKey: string;
  marker: StationMarker;
  tags: StationTag[];
  lines: StationLine[];
}

// 时刻表数据待补充，先用占位时间
const BUS_TIME_PLACEHOLDER = '--:--';

const LINE_A: StationLine = {
  id: 'a',
  badgeText: 'A',
  name: 'A 线',
  nameKey: 'tagLineA',
  firstBus: BUS_TIME_PLACEHOLDER,
  lastBus: BUS_TIME_PLACEHOLDER,
};

const LINE_NIGHT: StationLine = {
  id: 'night',
  badgeText: '1',
  name: '夜 1 路',
  nameKey: 'tagNight',
  firstBus: BUS_TIME_PLACEHOLDER,
  lastBus: BUS_TIME_PLACEHOLDER,
};

const TAG_LINE_A: StationTag = { label: 'A 线', i18nKey: 'tagLineA', className: 'tag--a' };
const TAG_NIGHT: StationTag = { label: '夜 1 路', i18nKey: 'tagNight', className: 'tag--night' };
const TAG_CHANGE: StationTag = { label: '换乘', i18nKey: 'tagChange' };

export const STATIONS: StationInfo[] = [
  {
    id: 'shelf',
    name: '架子',
    nameKey: 'shelf',
    sub: 'Shelf',
    subKey: 'shelfSub',
    desc: 'A 线起点站，从这里出发前往房间 B。',
    descKey: 'shelfDesc',
    marker: 'station',
    tags: [TAG_LINE_A],
    lines: [{ ...LINE_A, firstBus: '09:00', lastBus: '16:00' }],
  },
  {
    id: 'bedroomDoor',
    name: '房间B门口',
    nameKey: 'bedroomDoor',
    sub: 'Bedroom B Door',
    subKey: 'bedroomDoorSub',
    desc: 'A 线与夜 1 路在此换乘，可继续前往房间 B 总站。',
    descKey: 'bedroomDoorDesc',
    marker: 'change',
    tags: [TAG_LINE_A, TAG_NIGHT, TAG_CHANGE],
    lines: [
      { ...LINE_A, firstBus: '09:01', lastBus: '15:59' },
      { ...LINE_NIGHT, firstBus: '17:00', lastBus: '20:00' },
    ],
  },
  {
    id: 'bedroomTerminal',
    name: '房间B总站',
    nameKey: 'bedroomTerminal',
    sub: 'Bedroom B Terminal',
    subKey: 'bedroomTerminalSub',
    desc: 'A 线与夜 1 路终点站，站外连接暂缓开通路段。',
    descKey: 'bedroomTerminalDesc',
    marker: 'change',
    tags: [TAG_LINE_A, TAG_NIGHT, TAG_CHANGE],
    lines: [
      { ...LINE_A, firstBus: '09:00', lastBus: '16:00' },
      { ...LINE_NIGHT, firstBus: '17:00', lastBus: '20:00' },
    ],
  },
];
