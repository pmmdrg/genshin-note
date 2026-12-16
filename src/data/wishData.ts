import type { WishBannerType, WishBannerStats, WishRecord, UserCharacter } from '../types';

export const BANNER_NAMES: Record<WishBannerType, string> = {
  character: 'Nhân Vật',
  weapon: 'Vũ Khí',
  standard: 'Thường',
  chronicled: 'Sử Ký',
};

export const STANDARD_5STAR_CHARACTERS = [
  'Diluc',
  'Jean',
  'Keqing',
  'Mona',
  'Qiqi',
  'Tighnari',
  'Dehya',
  'Yumemizuki Mizuki',
  'Mizuki',
];

export interface Gacha5StarCharacter {
  name: string;
  nameVi: string;
  element: 'pyro' | 'hydro' | 'anemo' | 'electro' | 'dendro' | 'cryo' | 'geo';
  rarity?: 5;
  weaponType: 'sword' | 'claymore' | 'polearm' | 'bow' | 'catalyst';
  avatarUrl: string;
  isStandard: boolean;
}

export const GACHA_5STAR_CHARACTERS: Gacha5StarCharacter[] = [
  {
    "name": "Albedo",
    "nameVi": "Albedo",
    "element": "geo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Albedo.png",
    "isStandard": false
  },
  {
    "name": "Alhaitham",
    "nameVi": "Alhaitham",
    "element": "dendro",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Alhatham.png",
    "isStandard": false
  },
  {
    "name": "Aloy",
    "nameVi": "Aloy",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Aloy.png",
    "isStandard": false
  },
  {
    "name": "Anastasya",
    "nameVi": "Anastasya",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Anastasya.png",
    "isStandard": false
  },
  {
    "name": "Arataki Itto",
    "nameVi": "Arataki Itto",
    "element": "geo",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Itto.png",
    "isStandard": false
  },
  {
    "name": "Arlecchino",
    "nameVi": "Arlecchino",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Arlecchino.png",
    "isStandard": false
  },
  {
    "name": "Baizhu",
    "nameVi": "Baizhu",
    "element": "dendro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Baizhuer.png",
    "isStandard": false
  },
  {
    "name": "Chasca",
    "nameVi": "Chasca",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Chasca.png",
    "isStandard": false
  },
  {
    "name": "Chiori",
    "nameVi": "Chiori",
    "element": "geo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Chiori.png",
    "isStandard": false
  },
  {
    "name": "Citlali",
    "nameVi": "Citlali",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Citlali.png",
    "isStandard": false
  },
  {
    "name": "Clorinde",
    "nameVi": "Clorinde",
    "element": "electro",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Clorinde.png",
    "isStandard": false
  },
  {
    "name": "Columbina",
    "nameVi": "Columbina",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Columbina.png",
    "isStandard": false
  },
  {
    "name": "Cyno",
    "nameVi": "Cyno",
    "element": "electro",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Cyno.png",
    "isStandard": false
  },
  {
    "name": "Danica",
    "nameVi": "Danica",
    "element": "electro",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Danica.png",
    "isStandard": false
  },
  {
    "name": "Dehya",
    "nameVi": "Dehya",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Dehya.png",
    "isStandard": true
  },
  {
    "name": "Diluc",
    "nameVi": "Diluc",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Diluc.png",
    "isStandard": true
  },
  {
    "name": "Durin",
    "nameVi": "Durin",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Durin.png",
    "isStandard": false
  },
  {
    "name": "Emilie",
    "nameVi": "Emilie",
    "element": "dendro",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Emilie.png",
    "isStandard": false
  },
  {
    "name": "Escoffier",
    "nameVi": "Escoffier",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Escoffier.png",
    "isStandard": false
  },
  {
    "name": "Eula",
    "nameVi": "Eula",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Eula.png",
    "isStandard": false
  },
  {
    "name": "Flins",
    "nameVi": "Flins",
    "element": "electro",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Flins.png",
    "isStandard": false
  },
  {
    "name": "Furina",
    "nameVi": "Furina",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Furina.png",
    "isStandard": false
  },
  {
    "name": "Ganyu",
    "nameVi": "Ganyu",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Ganyu.png",
    "isStandard": false
  },
  {
    "name": "Hu Tao",
    "nameVi": "Hu Tao",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Hutao.png",
    "isStandard": false
  },
  {
    "name": "Ineffa",
    "nameVi": "Ineffa",
    "element": "electro",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Ineffa.png",
    "isStandard": false
  },
  {
    "name": "Jean",
    "nameVi": "Jean",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Qin.png",
    "isStandard": true
  },
  {
    "name": "Kaedehara Kazuha",
    "nameVi": "Kaedehara Kazuha",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Kazuha.png",
    "isStandard": false
  },
  {
    "name": "Kamisato Ayaka",
    "nameVi": "Kamisato Ayaka",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Ayaka.png",
    "isStandard": false
  },
  {
    "name": "Kamisato Ayato",
    "nameVi": "Kamisato Ayato",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Ayato.png",
    "isStandard": false
  },
  {
    "name": "Wanderer",
    "nameVi": "Kẻ Lang Thang",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Wanderer.png",
    "isStandard": false
  },
  {
    "name": "Keqing",
    "nameVi": "Keqing",
    "element": "electro",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Keqing.png",
    "isStandard": true
  },
  {
    "name": "Kinich",
    "nameVi": "Kinich",
    "element": "dendro",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Kinich.png",
    "isStandard": false
  },
  {
    "name": "Klee",
    "nameVi": "Klee",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Klee.png",
    "isStandard": false
  },
  {
    "name": "Lauma",
    "nameVi": "Lauma",
    "element": "dendro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Lauma.png",
    "isStandard": false
  },
  {
    "name": "Linnea",
    "nameVi": "Linnea",
    "element": "geo",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Linnea.png",
    "isStandard": false
  },
  {
    "name": "Lohen",
    "nameVi": "Lohen",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Lohen.png",
    "isStandard": false
  },
  {
    "name": "Lyney",
    "nameVi": "Lyney",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Liney.png",
    "isStandard": false
  },
  {
    "name": "Mavuika",
    "nameVi": "Mavuika",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Mavuika.png",
    "isStandard": false
  },
  {
    "name": "Mitya",
    "nameVi": "Mitya",
    "element": "electro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Mitya.png",
    "isStandard": false
  },
  {
    "name": "Mona",
    "nameVi": "Mona",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Mona.png",
    "isStandard": true
  },
  {
    "name": "Mualani",
    "nameVi": "Mualani",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Mualani.png",
    "isStandard": false
  },
  {
    "name": "Nahida",
    "nameVi": "Nahida",
    "element": "dendro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Nahida.png",
    "isStandard": false
  },
  {
    "name": "Navia",
    "nameVi": "Navia",
    "element": "geo",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Navia.png",
    "isStandard": false
  },
  {
    "name": "Nefer",
    "nameVi": "Nefer",
    "element": "dendro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Nefer.png",
    "isStandard": false
  },
  {
    "name": "Neuvillette",
    "nameVi": "Neuvillette",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Neuvillette.png",
    "isStandard": false
  },
  {
    "name": "Nicole",
    "nameVi": "Nicole",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Nicole.png",
    "isStandard": false
  },
  {
    "name": "Nilou",
    "nameVi": "Nilou",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Nilou.png",
    "isStandard": false
  },
  {
    "name": "Odette",
    "nameVi": "Odette",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Odette.png",
    "isStandard": false
  },
  {
    "name": "Qiqi",
    "nameVi": "Qiqi",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Qiqi.png",
    "isStandard": true
  },
  {
    "name": "Raiden Shogun",
    "nameVi": "Raiden Shogun",
    "element": "electro",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Shougun.png",
    "isStandard": false
  },
  {
    "name": "Sandrone",
    "nameVi": "Sandrone",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_MarionetteNew.png",
    "isStandard": false
  },
  {
    "name": "Sangonomiya Kokomi",
    "nameVi": "Sangonomiya Kokomi",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Kokomi.png",
    "isStandard": false
  },
  {
    "name": "Shenhe",
    "nameVi": "Shenhe",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Shenhe.png",
    "isStandard": false
  },
  {
    "name": "Sigewinne",
    "nameVi": "Sigewinne",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Sigewinne.png",
    "isStandard": false
  },
  {
    "name": "Skirk",
    "nameVi": "Skirk",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_SkirkNew.png",
    "isStandard": false
  },
  {
    "name": "Tartaglia",
    "nameVi": "Tartaglia",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Tartaglia.png",
    "isStandard": false
  },
  {
    "name": "Tighnari",
    "nameVi": "Tighnari",
    "element": "dendro",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Tighnari.png",
    "isStandard": true
  },
  {
    "name": "Varesa",
    "nameVi": "Varesa",
    "element": "electro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Varesa.png",
    "isStandard": false
  },
  {
    "name": "Varka",
    "nameVi": "Varka",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Varka.png",
    "isStandard": false
  },
  {
    "name": "Venti",
    "nameVi": "Venti",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Venti.png",
    "isStandard": false
  },
  {
    "name": "Vesna",
    "nameVi": "Vesna",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Vesna.png",
    "isStandard": false
  },
  {
    "name": "Vodyanitsa",
    "nameVi": "Vodyanitsa",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Vodyanitsa.png",
    "isStandard": false
  },
  {
    "name": "Wriothesley",
    "nameVi": "Wriothesley",
    "element": "cryo",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Wriothesley.png",
    "isStandard": false
  },
  {
    "name": "Xianyun",
    "nameVi": "Xianyun",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Liuyun.png",
    "isStandard": false
  },
  {
    "name": "Xiao",
    "nameVi": "Xiao",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Xiao.png",
    "isStandard": false
  },
  {
    "name": "Xilonen",
    "nameVi": "Xilonen",
    "element": "geo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Xilonen.png",
    "isStandard": false
  },
  {
    "name": "Yae Miko",
    "nameVi": "Yae Miko",
    "element": "electro",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Yae.png",
    "isStandard": false
  },
  {
    "name": "Yelan",
    "nameVi": "Yelan",
    "element": "hydro",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Yelan.png",
    "isStandard": false
  },
  {
    "name": "Yoimiya",
    "nameVi": "Yoimiya",
    "element": "pyro",
    "rarity": 5,
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Yoimiya.png",
    "isStandard": false
  },
  {
    "name": "Yumemizuki Mizuki",
    "nameVi": "Yumemizuki Mizuki",
    "element": "anemo",
    "rarity": 5,
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Mizuki.png",
    "isStandard": true
  },
  {
    "name": "Zhongli",
    "nameVi": "Zhongli",
    "element": "geo",
    "rarity": 5,
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Zhongli.png",
    "isStandard": false
  },
  {
    "name": "Zibai",
    "nameVi": "Zibai",
    "element": "geo",
    "rarity": 5,
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_AvatarIcon_Zibai.png",
    "isStandard": false
  }
];

export const STANDARD_5STAR_WEAPONS = [
  'Thiên Không Kiếm',
  'Thiên Không Kiêu Ngạo',
  'Xương Sống Thiên Không',
  'Cánh Thiên Không',
  'Quyển Thiên Không',
  'Kiếm Thiên Không',
  'Đại Kiếm Thiên Không',
  'Thương Thiên Không',
  'Quyển Sách Thiên Không',
  'Cung Amos',
  'Điển Tích Tây Phong',
  'Đường Cùng Của Sói',
  'Hòa Phác Diên',
  'Phong Ưng Kiếm',
  'Skyward Blade',
  'Skyward Pride',
  'Skyward Spine',
  'Skyward Harp',
  'Skyward Atlas',
  "Amos' Bow",
  'Lost Prayer to the Sacred Winds',
  "Wolf's Gravestone",
  'Primordial Jade Winged-Spear',
  'Aquila Favonia',
];

export const DEFAULT_BANNER_STATS: Record<WishBannerType, WishBannerStats> = {
  character: {
    currentPity: 38,
    isGuaranteed: false,
    capturingRadianceLossStreak: 1,
  },
  weapon: {
    currentPity: 15,
    isGuaranteed: false,
    capturingRadianceLossStreak: 0,
      },
  standard: {
    currentPity: 42,
    isGuaranteed: false,
    capturingRadianceLossStreak: 0,
  },
  chronicled: {
    currentPity: 0,
    isGuaranteed: false,
    capturingRadianceLossStreak: 0,
      },
};

export const INITIAL_WISH_HISTORY: WishRecord[] = [
  {
    id: 'wish-mavuika-1',
    name: 'Mavuika',
    nameVi: 'Mavuika',
    icon: 'https://enka.network/ui/UI_AvatarIcon_Mavuika.png',
    itemType: 'character',
    rarity: 5,
    bannerType: 'character',
    pity: 74,
    date: '2025-01-02',
    isRateUp: true,
    isCapturingRadiance: true,
    isGuaranteed: false,
    notes: 'Kích hoạt Bắt Lấy Ánh Sáng (Capturing Radiance)!',
  },
  {
    id: 'wish-diluc-1',
    name: 'Diluc',
    nameVi: 'Diluc',
    icon: 'https://enka.network/ui/UI_AvatarIcon_Diluc.png',
    itemType: 'character',
    rarity: 5,
    bannerType: 'character',
    pity: 78,
    date: '2024-11-20',
    isRateUp: false,
    isCapturingRadiance: false,
    isGuaranteed: false,
    notes: 'Lệch rate tại mốc 78',
  },
  {
    id: 'wish-furina-1',
    name: 'Furina',
    nameVi: 'Furina',
    icon: 'https://enka.network/ui/UI_AvatarIcon_Furina.png',
    itemType: 'character',
    rarity: 5,
    bannerType: 'character',
    pity: 76,
    date: '2024-07-15',
    isRateUp: true,
    isCapturingRadiance: false,
    isGuaranteed: true,
    notes: 'Nổ bảo hiểm Furina C1',
  },
  {
    id: 'wish-raiden-1',
    name: 'Raiden Shogun',
    nameVi: 'Raiden Shogun',
    icon: 'https://enka.network/ui/UI_AvatarIcon_Shougun.png',
    itemType: 'character',
    rarity: 5,
    bannerType: 'character',
    pity: 32,
    date: '2024-01-10',
    isRateUp: true,
    isCapturingRadiance: false,
    isGuaranteed: false,
    notes: 'Trúng 50/50 may mắn ở roll 32!',
  },
];

export interface PityInfo {
  maxPity: number;
  softPityStart: number;
  currentPity: number;
  pullsToSoftPity: number;
  pullsToHardPity: number;
  primosToHardPity: number;
  isSoftPity: boolean;
  progressPercent: number;
}

export function calculatePityInfo(banner: WishBannerType, currentPity: number): PityInfo {
  const isWeapon = banner === 'weapon';
  const maxPity = isWeapon ? 80 : 90;
  const softPityStart = isWeapon ? 65 : 75; // 75 for character/standard/chronicled, 65 for weapon
  const clamped = Math.max(0, Math.min(maxPity, currentPity));

  const pullsToSoftPity = Math.max(0, softPityStart - clamped);
  const pullsToHardPity = Math.max(0, maxPity - clamped);
  const primosToHardPity = pullsToHardPity * 160;
  const isSoftPity = clamped >= softPityStart;
  const progressPercent = Math.round((clamped / maxPity) * 100);

  return {
    maxPity,
    softPityStart,
    currentPity: clamped,
    pullsToSoftPity,
    pullsToHardPity,
    primosToHardPity,
    isSoftPity,
    progressPercent,
  };
}

export interface CapturingRadianceInfo {
  lossesSinceLastRadiance: number; // 0, 1, 2, 3+
  remainingLosses: number; // 3, 2, 1, 0
  guaranteedNext: boolean; // true if lossesSinceLastRadiance >= 3
  isGuaranteed: boolean;
  statusTitle: string;
  statusBadge: string;
}

/**
 * Tự động tính cơ chế Bắt Lấy Ánh Sáng kể từ lần Bắt Lấy Ánh Sáng gần nhất.
 * Cứ tích lũy đủ 3 lần lệch sẽ chắc chắn có Bắt Lấy Ánh Sáng ở lần 50/50 tiếp theo!
 */
export function calculateAutoCapturingRadiance(
  records: WishRecord[],
  isGuaranteed: boolean = false
): CapturingRadianceInfo {
  const charRecords = records.filter((r) => r.bannerType === 'character');
  let lossesSinceLastRadiance = 0;

  for (const r of charRecords) {
    if (r.isCapturingRadiance) {
      break;
    }
    if (!r.isRateUp) {
      lossesSinceLastRadiance++;
    }
  }

  const remainingLosses = Math.max(0, 3 - lossesSinceLastRadiance);
  const guaranteedNext = lossesSinceLastRadiance >= 3;

  let statusBadge = '';
  let statusTitle = '';

  if (guaranteedNext) {
    statusBadge = '100% Chắc Chắn';
    statusTitle = 'Chắc chắn có Bắt Lấy Ánh Sáng ở lần 50/50 tới!';
  } else {
    statusBadge = `${lossesSinceLastRadiance}/3 Lệch`;
    statusTitle = `Còn ${remainingLosses} lần lệch nữa chắc chắn có Bắt Lấy Ánh Sáng`;
  }

  return {
    lossesSinceLastRadiance,
    remainingLosses,
    guaranteedNext,
    isGuaranteed,
    statusTitle,
    statusBadge,
  };
}

export interface WishSummary {
  total5Star: number;
  rateUpCount: number; // Tổng số lần trúng rate 50/50 (tự nhiên + bắt sáng)
  naturalWinCount: number; // Trúng rate tự nhiên (50/50)
  capturingRadianceCount: number; // Trúng rate nhờ Bắt Lấy Ánh Sáng
  guaranteedCount: number; // Trúng rate nhờ Bảo Hiểm (không tính vào tỉ lệ 50/50)
  lost5050Count: number; // Lệch 50/50
  total5050Count: number; // Tổng số lần đối mặt 50/50 (rateUpCount + lost5050Count)
  characterCount: number;
  weaponCount: number;
  winRatePercent: number; // Tỉ lệ trúng 50/50: (rateUpCount / total5050Count) * 100
  averagePity: number;
  totalPrimos: number;
  luckTier: 'very_lucky' | 'lucky' | 'normal' | 'unlucky';
  luckLabel: string;
}

/**
 * Tìm bản ghi 5★ liền trước theo đúng chiều thời gian trên cùng banner.
 * Lưu ý: `wishHistory` lưu theo thứ tự MỚI NHẤT -> CŨ NHẤT (index 0 là mới nhất).
 * - Khi chỉnh sửa (`targetId`): chỉ tìm các bản ghi cũ hơn ở phía sau (`index > targetIndex`).
 * - Khi thêm mới: tìm bản ghi 5★ mới nhất hiện tại trên cùng banner.
 */
export function getPrecedingBannerWish(
  records: WishRecord[],
  bannerType: WishBannerType,
  targetId?: string
): WishRecord | undefined {
  const is5StarMatch = (r: WishRecord) =>
    r.bannerType === bannerType && (r.rarity === 5 || !r.rarity);

  if (targetId) {
    const targetIndex = records.findIndex((r) => r.id === targetId);
    if (targetIndex === -1) return undefined;
    return records.slice(targetIndex + 1).find(is5StarMatch);
  }

  return records.find(is5StarMatch);
}

/**
 * Chuẩn hóa cờ `isGuaranteed` theo đúng trình tự thời gian (cũ -> mới) cho từng banner.
 * - Bản ghi cũ nhất của mỗi banner giữ trạng thái bảo hiểm vốn có (nếu trúng rate và không bắt sáng).
 * - Mọi bản ghi tiếp theo xác định trực tiếp từ kết quả lần nổ 5★ ngay trước nó (`!prev.isRateUp`).
 */
export function normalizeWishHistoryGuarantees(records: WishRecord[]): WishRecord[] {
  if (!records || records.length === 0) return records;

  const hasSeenByBanner: Partial<Record<WishBannerType, boolean>> = {};
  const wasPrevLossByBanner: Partial<Record<WishBannerType, boolean>> = {};
  const result = new Array<WishRecord>(records.length);

  for (let i = records.length - 1; i >= 0; i--) {
    const r = records[i];
    const banner = r.bannerType;

    if (banner === 'standard' || (r.rarity && r.rarity !== 5)) {
      result[i] = r.isGuaranteed ? { ...r, isGuaranteed: false } : r;
      continue;
    }

    const canBeGuaranteed = r.isRateUp && !r.isCapturingRadiance;
    let nextGuaranteed = false;

    if (!hasSeenByBanner[banner]) {
      nextGuaranteed = canBeGuaranteed ? Boolean(r.isGuaranteed) : false;
      hasSeenByBanner[banner] = true;
    } else {
      nextGuaranteed = canBeGuaranteed ? Boolean(wasPrevLossByBanner[banner]) : false;
    }

    wasPrevLossByBanner[banner] = !r.isRateUp;
    result[i] = r.isGuaranteed === nextGuaranteed ? r : { ...r, isGuaranteed: nextGuaranteed };
  }

  return result;
}

export function calculateWishSummary(records: WishRecord[], bannerType?: WishBannerType): WishSummary {
  const normalized = normalizeWishHistoryGuarantees(records);
  // Chỉ tính các bản ghi 5★ (rarity 5 hoặc mặc định nếu chưa gán)
  const filtered = (bannerType ? normalized.filter((r) => r.bannerType === bannerType) : normalized).filter(
    (r) => r.rarity === 5 || !r.rarity
  );
  const total5Star = filtered.length;

  if (total5Star === 0) {
    return {
      total5Star: 0,
      rateUpCount: 0,
      naturalWinCount: 0,
      capturingRadianceCount: 0,
      guaranteedCount: 0,
      lost5050Count: 0,
      total5050Count: 0,
      characterCount: 0,
      weaponCount: 0,
      winRatePercent: 0,
      averagePity: 0,
      totalPrimos: 0,
      luckTier: 'normal',
      luckLabel: 'Chưa có dữ liệu',
    };
  }

  let rateUpCount = 0;
  let naturalWinCount = 0;
  let capturingRadianceCount = 0;
  let guaranteedCount = 0;
  let lost5050Count = 0;
  let characterCount = 0;
  let weaponCount = 0;
  let totalPity = 0;

  for (const r of filtered) {
    totalPity += r.pity;
    if (r.itemType === 'character') {
      characterCount++;
    } else {
      weaponCount++;
    }

    if (r.isCapturingRadiance) {
      // Kích hoạt Bắt Lấy Ánh Sáng: tính là thắng 50/50
      capturingRadianceCount++;
      rateUpCount++;
    } else if (!r.isRateUp) {
      // Lệch rate 50/50
      lost5050Count++;
    } else if (r.isGuaranteed) {
      // Trúng rate nhờ BẢO HIỂM: KHÔNG tính vào tỷ lệ trúng/lệch 50/50
      guaranteedCount++;
    } else {
      // Trúng rate thực sự không nhờ bảo hiểm (thắng 50/50 tự nhiên)
      naturalWinCount++;
      rateUpCount++;
    }
  }

  const total5050Count = rateUpCount + lost5050Count;
  const averagePity = Math.round((totalPity / total5Star) * 10) / 10;
  const totalPrimos = totalPity * 160;
  const winRatePercent = total5050Count > 0 ? Math.round((rateUpCount / total5050Count) * 100) : 0;

  let luckTier: WishSummary['luckTier'] = 'normal';
  let luckLabel = 'Bình Thường';

  if (averagePity < 50) {
    luckTier = 'very_lucky';
    luckLabel = 'Cực Kỳ May Mắn ✨';
  } else if (averagePity < 65) {
    luckTier = 'lucky';
    luckLabel = 'Khá May Mắn 🍀';
  } else if (averagePity < 76) {
    luckTier = 'normal';
    luckLabel = 'Bình Thường ⚖️';
  } else {
    luckTier = 'unlucky';
    luckLabel = 'Cần Thêm May Mắn 🛡️';
  }

  return {
    total5Star,
    rateUpCount,
    naturalWinCount,
    capturingRadianceCount,
    guaranteedCount,
    lost5050Count,
    total5050Count,
    characterCount,
    weaponCount,
    winRatePercent,
    averagePity,
    totalPrimos,
    luckTier,
    luckLabel,
  };
}

export interface Gacha5StarWeapon {
  name: string;
  nameVi: string;
  rarity?: 5;
  weaponType: 'sword' | 'claymore' | 'polearm' | 'bow' | 'catalyst';
  avatarUrl: string;
  isStandard: boolean;
}

export const GACHA_5STAR_WEAPONS: Gacha5StarWeapon[] = [
  {
    "name": "A Teaspoon of Transcendence",
    "nameVi": "Muỗng Trà Siêu Việt",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_CrystallineSword.png",
    "isStandard": false
  },
  {
    "name": "A Thousand Blazing Suns",
    "nameVi": "Thiên Dương Rực Lửa",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_RadianceSword.png",
    "isStandard": false
  },
  {
    "name": "A Thousand Floating Dreams",
    "nameVi": "Cõi Mộng Ngàn Đêm",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Ayus.png",
    "isStandard": false
  },
  {
    "name": "Absolution",
    "nameVi": "Xá Tội",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Estoc.png",
    "isStandard": false
  },
  {
    "name": "Amos' Bow",
    "nameVi": "Cung Amos",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Amos.png",
    "isStandard": true
  },
  {
    "name": "Angelos' Heptades",
    "nameVi": "Trần Quang Thất Dụ",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_FairyGarden.png",
    "isStandard": false
  },
  {
    "name": "Aqua Simulacra",
    "nameVi": "Nhược Thủy",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Kirin.png",
    "isStandard": false
  },
  {
    "name": "Aquila Favonia",
    "nameVi": "Phong Ưng Kiếm",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Falcon.png",
    "isStandard": true
  },
  {
    "name": "Astral Vulture's Crimson Plumage",
    "nameVi": "Xích Vũ Tinh Tựu",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Qoyllorsnova.png",
    "isStandard": false
  },
  {
    "name": "Athame Artis",
    "nameVi": "Hắc Ám Xâm Thực",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Motsognir.png",
    "isStandard": false
  },
  {
    "name": "Azurelight",
    "nameVi": "Thương Diệu",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_OuterSword.png",
    "isStandard": false
  },
  {
    "name": "Beacon of the Reed Sea",
    "nameVi": "Hải Đăng Bờ Biển Lau",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_Deshret.png",
    "isStandard": false
  },
  {
    "name": "Beyond the Chrysalis",
    "nameVi": "Cánh Bướm Biến Hóa",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Samosvist.png",
    "isStandard": false
  },
  {
    "name": "Bloodsoaked Ruins",
    "nameVi": "Tàn Tích Nhuốm Máu",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_TummaLyhty.png",
    "isStandard": false
  },
  {
    "name": "Calamity Queller",
    "nameVi": "Hủy Diệt",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Santika.png",
    "isStandard": false
  },
  {
    "name": "Cashflow Supervision",
    "nameVi": "Quản Đốc Vàng Ròng",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Wheatley.png",
    "isStandard": false
  },
  {
    "name": "Crane's Echoing Call",
    "nameVi": "Dư Âm Tiếng Hạc",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_MountainGale.png",
    "isStandard": false
  },
  {
    "name": "Crimson Moon's Semblance",
    "nameVi": "Hình Thái Xích Nguyệt",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_BloodMoon.png",
    "isStandard": false
  },
  {
    "name": "Disaster and Remorse",
    "nameVi": "Tai Họa Và Hối Hận",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Carbine.png",
    "isStandard": false
  },
  {
    "name": "Elegy for the End",
    "nameVi": "Tiếng Thở Dài Vô Tận",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Widsith.png",
    "isStandard": false
  },
  {
    "name": "Engulfing Lightning",
    "nameVi": "Đoạn Thảo Trường Đao",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Narukami.png",
    "isStandard": false
  },
  {
    "name": "Everlasting Moonglow",
    "nameVi": "Vầng Trăng Bất Diệt",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Kaleido.png",
    "isStandard": false
  },
  {
    "name": "Exaiphanes Blade",
    "nameVi": "Thanh Kiếm Exaiphanes",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_WeaponQuestSnezhnaya.png",
    "isStandard": false
  },
  {
    "name": "Fang of the Mountain King",
    "nameVi": "Nanh Sơn Vương",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_EmeraldSword.png",
    "isStandard": false
  },
  {
    "name": "Fractured Halo",
    "nameVi": "Hào Quang Tách Rời",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Perdix.png",
    "isStandard": false
  },
  {
    "name": "Freedom-Sworn",
    "nameVi": "Lời Thề Tự Do Cổ Xưa",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Widsith.png",
    "isStandard": false
  },
  {
    "name": "Gest of the Mighty Wolf",
    "nameVi": "Chiến Hùng Ca Của Sói",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_EnsisAquilonis.png",
    "isStandard": false
  },
  {
    "name": "Golden Frostbound Oath",
    "nameVi": "Lời Thề Vàng Sương Giá",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Alkonost.png",
    "isStandard": false
  },
  {
    "name": "Haran Geppaku Futsu",
    "nameVi": "Haran Geppaku Futsu",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Amenoma.png",
    "isStandard": false
  },
  {
    "name": "Hunter's Path",
    "nameVi": "Con Đường Thợ Săn",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Ayus.png",
    "isStandard": false
  },
  {
    "name": "Hymn of the Maelstrom",
    "nameVi": "Thánh Ca Vòng Xoáy",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Bludnye.png",
    "isStandard": false
  },
  {
    "name": "Jadefall's Splendor",
    "nameVi": "Ngọc Bích Huy Hoàng",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Morax.png",
    "isStandard": false
  },
  {
    "name": "Kagura's Verity",
    "nameVi": "Chân Ý Của Kagura",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Narukami.png",
    "isStandard": false
  },
  {
    "name": "Key of Khaj-Nisut",
    "nameVi": "Chìa Khóa Khaj-Nisut",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Deshret.png",
    "isStandard": false
  },
  {
    "name": "Light of Foliar Incision",
    "nameVi": "Ánh Lá Phán Quyết",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Ayus.png",
    "isStandard": false
  },
  {
    "name": "Lightbearing Moonshard",
    "nameVi": "Mảnh Trăng Ánh Sáng",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_SilverwareSaw.png",
    "isStandard": false
  },
  {
    "name": "Lost Prayer to the Sacred Winds",
    "nameVi": "Điển Tích Tây Phong",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Fourwinds.png",
    "isStandard": true
  },
  {
    "name": "Lumidouce Elegy",
    "nameVi": "Bi Ca Lumidouce",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Muguet.png",
    "isStandard": false
  },
  {
    "name": "Memory of Dust",
    "nameVi": "Khóa Trần Thế",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Kunwu.png",
    "isStandard": false
  },
  {
    "name": "Mistsplitter Reforged",
    "nameVi": "Ánh Sáng Đêm Sương Mù",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Narukami.png",
    "isStandard": false
  },
  {
    "name": "Nightweaver's Looking Glass",
    "nameVi": "Kính Dệt Màn Đêm",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_MenulisRing.png",
    "isStandard": false
  },
  {
    "name": "Nocturne's Curtain Call",
    "nameVi": "Dạ Khúc Hạ Màn",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Brisingamen.png",
    "isStandard": false
  },
  {
    "name": "Peak Patrol Song",
    "nameVi": "Khúc Ca Núi Đá",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_XochitlsTube.png",
    "isStandard": false
  },
  {
    "name": "Polar Star",
    "nameVi": "Ngôi Sao Cực Đông",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Worldbane.png",
    "isStandard": false
  },
  {
    "name": "Primordial Jade Cutter",
    "nameVi": "Bàn Nham Kết Lục",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Morax.png",
    "isStandard": false
  },
  {
    "name": "Primordial Jade Winged-Spear",
    "nameVi": "Hòa Phác Diên",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Morax.png",
    "isStandard": true
  },
  {
    "name": "Redhorn Stonethresher",
    "nameVi": "Xích Giác Phá Thạch Đao",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_Itadorimaru.png",
    "isStandard": false
  },
  {
    "name": "Reliquary of Truth",
    "nameVi": "Chân Ngôn Bí Hạp",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Sistrum.png",
    "isStandard": false
  },
  {
    "name": "Silverdawn",
    "nameVi": "Ngày Bạc",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Ullr.png",
    "isStandard": false
  },
  {
    "name": "Silvershower Heartstrings",
    "nameVi": "Màn Mưa Tơ Lòng",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Arcdange.png",
    "isStandard": false
  },
  {
    "name": "Skyward Atlas",
    "nameVi": "Quyển Thiên Không",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Dvalin.png",
    "isStandard": true
  },
  {
    "name": "Skyward Blade",
    "nameVi": "Thiên Không Kiếm",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Dvalin.png",
    "isStandard": true
  },
  {
    "name": "Skyward Harp",
    "nameVi": "Cánh Thiên Không",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Dvalin.png",
    "isStandard": true
  },
  {
    "name": "Skyward Pride",
    "nameVi": "Thiên Không Kiêu Ngạo",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_Dvalin.png",
    "isStandard": true
  },
  {
    "name": "Skyward Spine",
    "nameVi": "Xương Sống Thiên Không",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Dvalin.png",
    "isStandard": true
  },
  {
    "name": "Song of Broken Pines",
    "nameVi": "Tiếng Gió Trong Rừng Thông",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_Widsith.png",
    "isStandard": false
  },
  {
    "name": "Splendor of Tranquil Waters",
    "nameVi": "Sắc Nước Lộng Lẫy",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Regalis.png",
    "isStandard": false
  },
  {
    "name": "Staff of Homa",
    "nameVi": "Trượng Hộ Ma",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Homa.png",
    "isStandard": false
  },
  {
    "name": "Staff of the Scarlet Sands",
    "nameVi": "Quyền Trượng Cát Đỏ",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Deshret.png",
    "isStandard": false
  },
  {
    "name": "Starcaller's Watch",
    "nameVi": "Ánh Nhìn Tư Tế",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Figurines.png",
    "isStandard": false
  },
  {
    "name": "Starsealed Edict",
    "nameVi": "Sắc Lệnh Tinh Tú",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Chernaya.png",
    "isStandard": false
  },
  {
    "name": "Summit Shaper",
    "nameVi": "Kiếm Chước Phong",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Kunwu.png",
    "isStandard": false
  },
  {
    "name": "Sunny Morning Sleep-In",
    "nameVi": "Hòa Giấc Trong Nắng Mai",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_SakuraFan.png",
    "isStandard": false
  },
  {
    "name": "Surf's Up",
    "nameVi": "Thời Khắc Lướt Sóng",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_MechaPufferfish.png",
    "isStandard": false
  },
  {
    "name": "Symphonist of Scents",
    "nameVi": "Nhạc Sĩ Hương Thơm",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Trident.png",
    "isStandard": false
  },
  {
    "name": "The Daybreak Chronicles",
    "nameVi": "Biên Niên Sử Bình Minh",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Arianna.png",
    "isStandard": false
  },
  {
    "name": "The First Great Magic",
    "nameVi": "Màn Ảo Thuật Đầu Tiên",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Pledge.png",
    "isStandard": false
  },
  {
    "name": "The Unforged",
    "nameVi": "Kiếm Vô Công",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_Kunwu.png",
    "isStandard": false
  },
  {
    "name": "Thundering Pulse",
    "nameVi": "Sấm Sét Rung Động",
    "weaponType": "bow",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Bow_Narukami.png",
    "isStandard": false
  },
  {
    "name": "Tome of the Eternal Flow",
    "nameVi": "Nghi Thức Dòng Chảy Vĩnh Hằng",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Iudex.png",
    "isStandard": false
  },
  {
    "name": "Torrents of Spring",
    "nameVi": "Thủy Triều Mùa Xuân",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_Anchor.png",
    "isStandard": false
  },
  {
    "name": "Tulaytullah's Remembrance",
    "nameVi": "Hồi Ức Tulaytullah",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_Alaya.png",
    "isStandard": false
  },
  {
    "name": "Uraku Misugiri",
    "nameVi": "Uraku Misugiri",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Needle.png",
    "isStandard": false
  },
  {
    "name": "Verdict",
    "nameVi": "Phán Quyết",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_GoldenVerdict.png",
    "isStandard": false
  },
  {
    "name": "Vivid Notions",
    "nameVi": "Tâm Niệm Sắc Màu",
    "weaponType": "catalyst",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Catalyst_VaresaTransformer.png",
    "isStandard": false
  },
  {
    "name": "Vortex Vanquisher",
    "nameVi": "Giáo Nịnh Thần",
    "weaponType": "polearm",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Pole_Kunwu.png",
    "isStandard": false
  },
  {
    "name": "Whitelake Frostfeather",
    "nameVi": "Bạch Hồ Đông Vũ",
    "weaponType": "sword",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Sword_Swanlake.png",
    "isStandard": false
  },
  {
    "name": "Wolf's Gravestone",
    "nameVi": "Đường Cùng Của Sói",
    "weaponType": "claymore",
    "avatarUrl": "https://enka.network/ui/UI_EquipIcon_Claymore_Wolfmound.png",
    "isStandard": true
  }
];

export function normalizeWishSearchKey(value: string): string {
  return (value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

export const WISH_SEARCH_ALIASES: Record<string, string[]> = {
  // Characters
  anastasya: ['tsaritsa', 'bang than'],
  tartaglia: ['childe', 'ajax', 'quan tinh'],
  wanderer: ['scaramouche', 'ke lang thang', 'kelangthang', 'hat guy'],
  'raiden shogun': ['ei', 'baal', 'raiden', 'loi than'],
  zhongli: ['morax', 'rex lapis', 'nham than'],
  venti: ['barbatos', 'phong than'],
  nahida: ['kusanali', 'buer', 'thao than'],
  furina: ['focalors', 'thuy than'],
  mavuika: ['habaki', 'hoa than'],
  'yumemizuki mizuki': ['mizuki', 'baku'],
  aloy: ['aloy'],
  // Weapons
  'staff of homa': ['truong homa', 'homa', 'tran hu tao'],
  'engulfing lightning': ['doan thao', 'doan thao tram quang', 'tran raiden'],
  "crimson moon's semblance": ['xich nguyet liem', 'tran arlecchino'],
  'a thousand blazing suns': ['thien nhat thieu dot', 'tran mavuika'],
  'tome of the eternal flow': ['dong chay giam sat', 'tran neuvillette'],
  'splendor of tranquil waters': ['anh lua tu do', 'sac nuoc tinh lang', 'tran furina'],
  "nocturne's curtain call": ['chan nguy thien ngan', 'tran mizuki', 'da khuc ha man', 'nocturne'],
  azurelight: ['am vu skirk', 'thuong dieu', 'tran skirk'],
  'bloodsoaked ruins': ['khuc ca dem toi', 'tan tich nhuom mau'],
  'mistsplitter reforged': ['mistsplitter', 'anh sang dem suong mu', 'anh sang khoi suong', 'tran ayaka'],
  'aqua simulacra': ['aqua', 'nhuoc thuy', 'tran yelan'],
  'thundering pulse': ['sam set rung dong', 'tran yoimiya'],
  "hunter's path": ['con duong tho san', 'cung tho san', 'cung lua tho san', 'tran tighnari'],
  'beacon of the reed sea': ['hai dang bo bien lau', 'hai dang bo bien say', 'tran dehya'],
  'redhorn stonethresher': ['xich giac', 'xich giac pha thach dao', 'tran itto'],
  'starsealed edict': ['sac lenh tinh tu', 'tran mitya'],
  silverdawn: ['ngay bac', 'tran anastasya', 'tran tsaritsa', 'tran bang than'],
  'torrents of spring': ['thuy trieu mua xuan', 'tran danica'],
};

const NON_GACHA_5STAR_IDS = new Set([
  'char-hoyo-10000005', // Aether (Traveler Male)
  'char-hoyo-10000007', // Lumine (Traveler Female)
  'char-hoyo-10000117', // Manekin
  'char-hoyo-10000118', // Manekina
]);

const NON_GACHA_5STAR_NAMES = new Set([
  'aether',
  'lumine',
  'traveler',
  'nhaluhanh',
  'lukhach',
  'manekin',
  'manekina',
  'nguoimaunam',
  'nguoimaunu',
]);

const STANDARD_CHAR_KEY_SET = new Set(STANDARD_5STAR_CHARACTERS.map(normalizeWishSearchKey));
const STANDARD_WEAPON_KEY_SET = new Set(STANDARD_5STAR_WEAPONS.map(normalizeWishSearchKey));

function extractAssetKey(url?: string): string {
  if (!url) return '';
  const match = url.match(/(UI_(?:AvatarIcon|EquipIcon)_[A-Za-z0-9_]+)/i);
  return match ? match[1].toLowerCase() : '';
}

function isNonGacha5StarCharacter(char: UserCharacter): boolean {
  if (NON_GACHA_5STAR_IDS.has(char.id)) return true;
  const icon = char.icon || '';
  if (
    icon.includes('PlayerBoy') ||
    icon.includes('PlayerGirl') ||
    icon.includes('MannequinBoy') ||
    icon.includes('MannequinGirl')
  ) {
    return true;
  }
  const nameKey = normalizeWishSearchKey(char.name);
  const nameViKey = normalizeWishSearchKey(char.nameVi);
  return NON_GACHA_5STAR_NAMES.has(nameKey) || NON_GACHA_5STAR_NAMES.has(nameViKey);
}

function inferWeaponType(typeName?: string): Gacha5StarCharacter['weaponType'] {
  const key = normalizeWishSearchKey(typeName || '');
  if (key.includes('claymore') || key.includes('trongkiem') || key.includes('daikiem')) return 'claymore';
  if (key.includes('pole') || key.includes('candai') || key.includes('thuong')) return 'polearm';
  if (key.includes('bow') || key.includes('cung')) return 'bow';
  if (key.includes('catalyst') || key.includes('phapkhi')) return 'catalyst';
  return 'sword';
}

export function isStandard5StarCharacter(name: string, nameVi?: string): boolean {
  return (
    STANDARD_CHAR_KEY_SET.has(normalizeWishSearchKey(name)) ||
    (!!nameVi && STANDARD_CHAR_KEY_SET.has(normalizeWishSearchKey(nameVi)))
  );
}

export function isStandard5StarWeapon(name: string, nameVi?: string): boolean {
  return (
    STANDARD_WEAPON_KEY_SET.has(normalizeWishSearchKey(name)) ||
    (!!nameVi && STANDARD_WEAPON_KEY_SET.has(normalizeWishSearchKey(nameVi)))
  );
}

/**
 * Tự động gộp nhân vật 5★ mới từ dữ liệu trực tuyến (Yatta API) và HoYoLAB (Danh Sách Nhân Vật)
 * vào danh sách chọn 5★ của Cầu Nguyện để luôn có nhân vật mới cho mọi phiên bản.
 */
export function getMergedGacha5StarCharacters(
  syncedCharacters: UserCharacter[],
  dynamicCharacters: Gacha5StarCharacter[] = []
): Gacha5StarCharacter[] {
  const seenKeys = new Set<string>();
  for (const c of GACHA_5STAR_CHARACTERS) {
    seenKeys.add(normalizeWishSearchKey(c.name));
    seenKeys.add(normalizeWishSearchKey(c.nameVi));
    const assetKey = extractAssetKey(c.avatarUrl);
    if (assetKey) seenKeys.add(assetKey);
    const aliases = WISH_SEARCH_ALIASES[c.name.toLowerCase()];
    if (aliases) {
      for (const al of aliases) seenKeys.add(normalizeWishSearchKey(al));
    }
  }

  const additions: Gacha5StarCharacter[] = [];

  // 1. Live online 5★ catalog items (new patches)
  for (const dyn of dynamicCharacters) {
    const nameKey = normalizeWishSearchKey(dyn.name);
    const nameViKey = normalizeWishSearchKey(dyn.nameVi);
    const assetKey = extractAssetKey(dyn.avatarUrl);
    if (!nameKey && !nameViKey) continue;
    if (
      NON_GACHA_5STAR_NAMES.has(nameKey) ||
      NON_GACHA_5STAR_NAMES.has(nameViKey) ||
      (nameKey && seenKeys.has(nameKey)) ||
      (nameViKey && seenKeys.has(nameViKey)) ||
      (assetKey && seenKeys.has(assetKey))
    ) {
      continue;
    }

    if (nameKey) seenKeys.add(nameKey);
    if (nameViKey) seenKeys.add(nameViKey);
    if (assetKey) seenKeys.add(assetKey);
    additions.push({
      ...dyn,
      rarity: 5,
      isStandard: dyn.isStandard || isStandard5StarCharacter(dyn.name, dyn.nameVi),
    });
  }

  // 2. Live HoYoLAB synced 5★ characters
  for (const char of syncedCharacters) {
    if (char.rarity !== 5 || isNonGacha5StarCharacter(char)) continue;

    const nameKey = normalizeWishSearchKey(char.name);
    const nameViKey = normalizeWishSearchKey(char.nameVi);
    const assetKey = extractAssetKey(char.icon);

    if (!nameKey && !nameViKey) continue;
    if (
      (nameKey && seenKeys.has(nameKey)) ||
      (nameViKey && seenKeys.has(nameViKey)) ||
      (assetKey && seenKeys.has(assetKey))
    ) {
      continue;
    }

    if (nameKey) seenKeys.add(nameKey);
    if (nameViKey) seenKeys.add(nameViKey);
    if (assetKey) seenKeys.add(assetKey);

    const displayName = (char.name || char.nameVi).trim();
    const displayNameVi = (char.nameVi || char.name).trim();

    additions.push({
      name: displayName,
      nameVi: displayNameVi,
      element: char.element || 'pyro',
      rarity: 5,
      weaponType: inferWeaponType(char.weapon?.typeName),
      avatarUrl: char.icon || char.image || '',
      isStandard: isStandard5StarCharacter(displayName, displayNameVi),
    });
  }

  return additions.length > 0
    ? [...additions, ...GACHA_5STAR_CHARACTERS]
    : GACHA_5STAR_CHARACTERS;
}

/**
 * Tự động gộp vũ khí 5★ mới từ dữ liệu trực tuyến (Yatta API) và các nhân vật đã đồng bộ HoYoLAB
 * vào danh sách Cầu Nguyện Vũ Khí & Sử Ký.
 */
export function getMergedGacha5StarWeapons(
  syncedCharacters: UserCharacter[],
  dynamicWeapons: Gacha5StarWeapon[] = []
): Gacha5StarWeapon[] {
  const seenKeys = new Set<string>();
  for (const w of GACHA_5STAR_WEAPONS) {
    seenKeys.add(normalizeWishSearchKey(w.name));
    seenKeys.add(normalizeWishSearchKey(w.nameVi));
    const assetKey = extractAssetKey(w.avatarUrl);
    if (assetKey) seenKeys.add(assetKey);
    const aliases = WISH_SEARCH_ALIASES[w.name.toLowerCase()];
    if (aliases) {
      for (const al of aliases) seenKeys.add(normalizeWishSearchKey(al));
    }
  }

  const additions: Gacha5StarWeapon[] = [];

  // 1. Live online 5★ weapons catalog (new patches)
  for (const dyn of dynamicWeapons) {
    const nameKey = normalizeWishSearchKey(dyn.name);
    const nameViKey = normalizeWishSearchKey(dyn.nameVi);
    const assetKey = extractAssetKey(dyn.avatarUrl);
    if (!nameKey && !nameViKey) continue;
    if (
      (nameKey && seenKeys.has(nameKey)) ||
      (nameViKey && seenKeys.has(nameViKey)) ||
      (assetKey && seenKeys.has(assetKey))
    ) {
      continue;
    }

    if (nameKey) seenKeys.add(nameKey);
    if (nameViKey) seenKeys.add(nameViKey);
    if (assetKey) seenKeys.add(assetKey);
    additions.push({
      ...dyn,
      rarity: 5,
      isStandard: dyn.isStandard || isStandard5StarWeapon(dyn.name, dyn.nameVi),
    });
  }

  // 2. Live HoYoLAB equipped 5★ weapons
  for (const char of syncedCharacters) {
    const wep = char.weapon;
    if (!wep || wep.rarity !== 5 || !wep.name || wep.name === 'Vũ Khí Trang Bị' || !wep.icon) continue;
    if (wep.icon.includes('UI_EquipIcon_Sword_Pleroma')) continue;

    const nameKey = normalizeWishSearchKey(wep.name);
    const assetKey = extractAssetKey(wep.icon);
    if (!nameKey) continue;
    if (seenKeys.has(nameKey) || (assetKey && seenKeys.has(assetKey))) continue;

    seenKeys.add(nameKey);
    if (assetKey) seenKeys.add(assetKey);

    const trimmedName = wep.name.trim();
    additions.push({
      name: trimmedName,
      nameVi: trimmedName,
      rarity: 5,
      weaponType: inferWeaponType(wep.typeName),
      avatarUrl: wep.icon,
      isStandard: isStandard5StarWeapon(trimmedName),
    });
  }

  return additions.length > 0
    ? [...additions, ...GACHA_5STAR_WEAPONS]
    : GACHA_5STAR_WEAPONS;
}
