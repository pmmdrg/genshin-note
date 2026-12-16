import {
  GACHA_5STAR_CHARACTERS,
  GACHA_5STAR_WEAPONS,
  isStandard5StarCharacter,
  isStandard5StarWeapon,
  normalizeWishSearchKey,
} from '../data/wishData';
import type { Gacha5StarCharacter, Gacha5StarWeapon } from '../data/wishData';

const YATTA_API_BASE = 'https://gi.yatta.moe/api/v2';

const ELEMENT_MAP: Record<string, Gacha5StarCharacter['element']> = {
  Fire: 'pyro',
  Water: 'hydro',
  Wind: 'anemo',
  Electric: 'electro',
  Grass: 'dendro',
  Ice: 'cryo',
  Rock: 'geo',
};

const WEAPON_TYPE_MAP: Record<string, Gacha5StarWeapon['weaponType']> = {
  WEAPON_SWORD_ONE_HAND: 'sword',
  WEAPON_CLAYMORE: 'claymore',
  WEAPON_POLE: 'polearm',
  WEAPON_BOW: 'bow',
  WEAPON_CATALYST: 'catalyst',
};

interface YattaAvatarItem {
  id: number | string;
  rank: number;
  name: string;
  element?: string | null;
  weaponType?: string;
  icon?: string;
  beta?: boolean;
}

interface YattaWeaponItem {
  id: number | string;
  rank: number;
  type?: string;
  name: string;
  icon?: string;
  beta?: boolean;
}

interface YattaListResponse<T> {
  response: number;
  data?: {
    items?: Record<string, T>;
  };
}

const EXCLUDED_AVATAR_ID_PREFIXES = ['10000005', '10000007', '10000117', '10000118'];

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 8000): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchVietnameseDetailName(kind: 'avatar' | 'weapon', id: string): Promise<string | null> {
  const json = await fetchJsonWithTimeout<{ data?: { name?: string } }>(
    `${YATTA_API_BASE}/vi/${kind}/${encodeURIComponent(id)}`,
    5000
  );
  return json?.data?.name || null;
}

function isNonGachaYattaAvatar(id: string, item: YattaAvatarItem): boolean {
  if (EXCLUDED_AVATAR_ID_PREFIXES.some((prefix) => id.startsWith(prefix))) return true;
  const icon = item.icon || '';
  if (
    icon.includes('PlayerBoy') ||
    icon.includes('PlayerGirl') ||
    icon.includes('MannequinBoy') ||
    icon.includes('MannequinGirl')
  ) {
    return true;
  }
  const nameKey = normalizeWishSearchKey(item.name);
  return ['traveler', 'aether', 'lumine', 'manekin', 'manekina'].includes(nameKey);
}

export interface LiveWishCatalogResult {
  characters: Gacha5StarCharacter[];
  weapons: Gacha5StarWeapon[];
}

/**
 * Tự động đồng bộ các nhân vật 5★ và vũ khí 5★ mới ra mắt từ API dữ liệu game trực tuyến (Yatta)
 * mà chưa có sẵn trong danh sách tĩnh `wishData.ts`.
 * - Chỉ lấy vật phẩm 5★ chính thức (loại bỏ beta, Nhà Lữ Hành, Người Mẫu và skin vũ khí).
 * - Trả về phần chênh lệch (delta) để lưu cache gọn nhẹ trong localStorage.
 */
export async function fetchLiveWishCatalogDelta(): Promise<LiveWishCatalogResult | null> {
  const [enAvatarsRes, viAvatarsRes, enWeaponsRes, viWeaponsRes] = await Promise.all([
    fetchJsonWithTimeout<YattaListResponse<YattaAvatarItem>>(`${YATTA_API_BASE}/en/avatar`),
    fetchJsonWithTimeout<YattaListResponse<YattaAvatarItem>>(`${YATTA_API_BASE}/vi/avatar`),
    fetchJsonWithTimeout<YattaListResponse<YattaWeaponItem>>(`${YATTA_API_BASE}/en/weapon`),
    fetchJsonWithTimeout<YattaListResponse<YattaWeaponItem>>(`${YATTA_API_BASE}/vi/weapon`),
  ]);

  const enAvatars = enAvatarsRes?.data?.items;
  const enWeapons = enWeaponsRes?.data?.items;
  if (!enAvatars && !enWeapons) return null;

  const viAvatars = viAvatarsRes?.data?.items || {};
  const viWeapons = viWeaponsRes?.data?.items || {};

  const staticCharKeys = new Set<string>();
  for (const c of GACHA_5STAR_CHARACTERS) {
    staticCharKeys.add(normalizeWishSearchKey(c.name));
    staticCharKeys.add(normalizeWishSearchKey(c.nameVi));
  }

  const staticWeaponKeys = new Set<string>();
  for (const w of GACHA_5STAR_WEAPONS) {
    staticWeaponKeys.add(normalizeWishSearchKey(w.name));
    staticWeaponKeys.add(normalizeWishSearchKey(w.nameVi));
  }

  const newCharacters: Gacha5StarCharacter[] = [];
  if (enAvatars) {
    const missingAvatarEntries: Array<[string, YattaAvatarItem]> = [];
    for (const [id, item] of Object.entries(enAvatars)) {
      if (item.rank !== 5 || item.beta || !item.name || !item.icon) continue;
      if (isNonGachaYattaAvatar(id, item)) continue;
      if (staticCharKeys.has(normalizeWishSearchKey(item.name))) continue;
      missingAvatarEntries.push([id, item]);
    }

    // Sort newest IDs first so latest patch characters show up at the top
    missingAvatarEntries.sort((a, b) => Number(b[0]) - Number(a[0]));

    let detailFetches = 0;
    for (const [id, item] of missingAvatarEntries) {
      let nameVi: string | undefined = viAvatars[id]?.name;
      if (!nameVi && detailFetches < 5) {
        detailFetches++;
        nameVi = (await fetchVietnameseDetailName('avatar', id)) || undefined;
      }

      newCharacters.push({
        name: item.name,
        nameVi: nameVi || item.name,
        element: (item.element && ELEMENT_MAP[item.element]) || 'pyro',
        rarity: 5,
        weaponType: (item.weaponType && WEAPON_TYPE_MAP[item.weaponType]) || 'sword',
        avatarUrl: `https://enka.network/ui/${item.icon}.png`,
        isStandard: isStandard5StarCharacter(item.name, nameVi),
      });
    }
  }

  const newWeapons: Gacha5StarWeapon[] = [];
  if (enWeapons) {
    const missingWeaponEntries: Array<[string, YattaWeaponItem]> = [];
    for (const [id, item] of Object.entries(enWeapons)) {
      const numericId = Number(id);
      if (item.rank !== 5 || item.beta || !item.name || !item.icon) continue;
      // Exclude cosmetic weapon skins (id >= 200000 or _Morph assets)
      if (!Number.isFinite(numericId) || numericId >= 200000 || item.icon.includes('_Morph')) continue;
      if (staticWeaponKeys.has(normalizeWishSearchKey(item.name))) continue;
      missingWeaponEntries.push([id, item]);
    }

    // Sort newest IDs first
    missingWeaponEntries.sort((a, b) => Number(b[0]) - Number(a[0]));

    let detailFetches = 0;
    for (const [id, item] of missingWeaponEntries) {
      let nameVi: string | undefined = viWeapons[id]?.name;
      if (!nameVi && detailFetches < 6) {
        detailFetches++;
        nameVi = (await fetchVietnameseDetailName('weapon', id)) || undefined;
      }

      newWeapons.push({
        name: item.name,
        nameVi: nameVi || item.name,
        rarity: 5,
        weaponType: (item.type && WEAPON_TYPE_MAP[item.type]) || 'sword',
        avatarUrl: `https://enka.network/ui/${item.icon}.png`,
        isStandard: isStandard5StarWeapon(item.name, nameVi),
      });
    }
  }

  return {
    characters: newCharacters,
    weapons: newWeapons,
  };
}

/**
 * Fallback URL sang CDN Yatta nếu Enka chưa cập nhật kịp icon của vật phẩm mới ra trong ngày.
 */
export function getFallbackAssetIconUrl(url: string): string | null {
  if (!url || !url.includes('enka.network/ui/')) return null;
  const match = url.match(/(UI_(?:AvatarIcon|EquipIcon)_[A-Za-z0-9_]+\.png)/i);
  if (!match) return null;
  return `https://gi.yatta.moe/assets/UI/${match[1]}`;
}
