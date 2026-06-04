import abagusii from './abagusii.json';
import chichewa from './chichewa.json';
import dg from './dg.json';
import dholuo from './dholuo.json';
import english from './english.json';
import es from './es.json';
import gikuyu from './gikuyu.json';
import hl from './hl.json';
import kinyarwanda from './kinyarwanda.json';
import kirundi from './kirundi.json';
import ndebele from './ndebele.json';
import pt from './pt.json';
import ru from './ru.json';
import sdah from './sdah.json';
import shona from './shona.json';
import sotho from './sotho.json';
import swahili from './swahili.json';
import tonga from './tonga.json';
import tswana from './tswana.json';
import venda from './venda.json';
import xhosa from './xhosa.json';
import xitsonga from './xitsonga.json';

export interface Hymn {
  title: string;
  number: number;
  markdown: string;
}

export interface HymnalMeta {
  id: string;
  displayName: string;
  englishName: string;
  incomplete: boolean;
  data: Hymn[];
}

export const HYMNALS: HymnalMeta[] = [
  { id: 'sdah',       displayName: 'SDA Hymnal',  englishName: 'SDA Hymnal (English)',   incomplete: false, data: sdah       as Hymn[] },
  { id: 'english',    displayName: 'English',      englishName: 'English Hymns',          incomplete: false, data: english    as Hymn[] },
  { id: 'swahili',    displayName: 'Kiswahili',    englishName: 'Swahili',                incomplete: false, data: swahili    as Hymn[] },
  { id: 'kinyarwanda',displayName: 'Kinyarwanda',  englishName: 'Kinyarwanda',            incomplete: false, data: kinyarwanda as Hymn[] },
  { id: 'gikuyu',     displayName: 'Gĩkũyũ',      englishName: 'Gikuyu',                 incomplete: false, data: gikuyu     as Hymn[] },
  { id: 'dholuo',     displayName: 'Dholuo',       englishName: 'Dholuo',                 incomplete: false, data: dholuo     as Hymn[] },
  { id: 'abagusii',   displayName: 'Ekegusii',     englishName: 'Abagusii (Ekegusii)',    incomplete: false, data: abagusii   as Hymn[] },
  { id: 'chichewa',   displayName: 'Chichewa',     englishName: 'Chichewa',               incomplete: false, data: chichewa   as Hymn[] },
  { id: 'shona',      displayName: 'Shona',        englishName: 'Shona',                  incomplete: false, data: shona      as Hymn[] },
  { id: 'ndebele',    displayName: 'isiNdebele',   englishName: 'Ndebele',                incomplete: false, data: ndebele    as Hymn[] },
  { id: 'xhosa',      displayName: 'isiXhosa',     englishName: 'Xhosa',                  incomplete: false, data: xhosa      as Hymn[] },
  { id: 'xitsonga',   displayName: 'Xitsonga',     englishName: 'Xitsonga',               incomplete: false, data: xitsonga   as Hymn[] },
  { id: 'tswana',     displayName: 'Setswana',     englishName: 'Tswana',                 incomplete: false, data: tswana     as Hymn[] },
  { id: 'sotho',      displayName: 'Sesotho',      englishName: 'Sotho',                  incomplete: false, data: sotho      as Hymn[] },
  { id: 'venda',      displayName: 'Tshivenḓa',   englishName: 'Venda',                  incomplete: false, data: venda      as Hymn[] },
  { id: 'tonga',      displayName: 'Chitonga',     englishName: 'Tonga',                  incomplete: false, data: tonga      as Hymn[] },
  { id: 'es',         displayName: 'Español',      englishName: 'Spanish',                incomplete: false, data: es         as Hymn[] },
  { id: 'pt',         displayName: 'Português',    englishName: 'Portuguese',             incomplete: false, data: pt         as Hymn[] },
  { id: 'ru',         displayName: 'Русский',      englishName: 'Russian',                incomplete: false, data: ru         as Hymn[] },
  { id: 'kirundi',    displayName: 'Kirundi',      englishName: 'Kirundi',                incomplete: true,  data: kirundi    as Hymn[] },
  { id: 'dg',         displayName: 'Dagbani',      englishName: 'Dagbani',                incomplete: true,  data: dg         as Hymn[] },
  { id: 'hl',         displayName: 'HL',           englishName: 'HL',                     incomplete: true,  data: hl         as Hymn[] },
];

export const HYMNAL_MAP: Record<string, HymnalMeta> = Object.fromEntries(
  HYMNALS.map((h) => [h.id, h]),
);

export const DEFAULT_HYMNAL_ID = 'sdah';
