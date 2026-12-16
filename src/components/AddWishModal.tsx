import React, { useState, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, Sparkles, CheckCircle2, XCircle, Search, Shield } from 'lucide-react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { useStore } from '../store/useStore';
import { useDebounce } from '../hooks/useDebounce';
import type { WishBannerType, WishRecord } from '../types';
import {
  STANDARD_5STAR_CHARACTERS,
  STANDARD_5STAR_WEAPONS,
  BANNER_NAMES,
  WISH_SEARCH_ALIASES,
  normalizeWishSearchKey,
  getMergedGacha5StarCharacters,
  getMergedGacha5StarWeapons,
  getPrecedingBannerWish,
} from '../data/wishData';
import { getFallbackAssetIconUrl } from '../utils/wishCatalogSync';

interface AddWishModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingWish?: WishRecord | null;
  defaultBanner?: WishBannerType;
}

interface DialogProps {
  onClose: () => void;
  editingWish?: WishRecord | null;
  defaultBanner: WishBannerType;
}

function itemMatchesQuery(name: string, nameVi: string, qClean: string): boolean {
  if (!qClean) return true;
  const nClean = normalizeWishSearchKey(name);
  const viClean = normalizeWishSearchKey(nameVi);
  if (nClean.includes(qClean) || viClean.includes(qClean)) return true;

  const key = name.toLowerCase();
  const aliasList = WISH_SEARCH_ALIASES[key];
  if (aliasList && aliasList.some((al) => normalizeWishSearchKey(al).includes(qClean))) {
    return true;
  }
  return false;
}

interface GachaCardProps {
  name: string;
  nameVi: string;
  icon: string;
  isStandard: boolean;
  isSelected: boolean;
  showStandardBadge: boolean;
  onSelect: (item: { name: string; nameVi: string }) => void;
}

const GachaItemCard = React.memo<GachaCardProps>(
  ({ name, nameVi, icon, isStandard, isSelected, showStandardBadge, onSelect }) => {
    return (
      <button
        type="button"
        onClick={() => onSelect({ name, nameVi })}
        className={`relative p-1.5 rounded-xl flex flex-col items-center gap-1 transition-colors duration-200 cursor-pointer text-center group ${
          isSelected
            ? 'bg-amber-500/25 border-2 border-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.4)] scale-105'
            : 'bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.08]'
        }`}
      >
        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-black/40 border border-amber-400/30 shrink-0">
          <img
            src={icon}
            alt={nameVi || name}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallbackApplied) return;
              const fallback = getFallbackAssetIconUrl(icon);
              if (fallback) {
                img.dataset.fallbackApplied = '1';
                img.src = fallback;
              }
            }}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {showStandardBadge && isStandard && (
            <span className="absolute top-0 right-0 text-[8px] bg-rose-500/90 text-white font-extrabold px-1 rounded-bl-md">
              Lệch
            </span>
          )}
        </div>
        <span className="text-[10px] font-medium text-slate-200 line-clamp-1 leading-tight w-full truncate">
          {nameVi || name}
        </span>
        {isSelected && (
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shadow-md bg-amber-400 text-black">
            ✓
          </div>
        )}
      </button>
    );
  }
);
GachaItemCard.displayName = 'GachaItemCard';

const AddWishDialog: React.FC<DialogProps> = ({ onClose, editingWish, defaultBanner }) => {
  const {
    addWishRecord,
    updateWishRecord,
    wishBannerStats,
    wishHistory,
    characters,
    dynamicWishCharacters,
    dynamicWishWeapons,
  } = useStore();

  const [gridRef] = useAutoAnimate<HTMLDivElement>({
    duration: 220,
    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
  });

  const bannerType: WishBannerType = editingWish?.bannerType || defaultBanner || 'character';

  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 150);

  const [selectedItemName, setSelectedItemName] = useState<string>(() => {
    if (editingWish) return editingWish.nameVi || editingWish.name;
    if (bannerType === 'weapon') {
      return 'Trượng Hộ Ma';
    }
    if (bannerType === 'standard' || bannerType === 'chronicled') {
      return 'Jean';
    }
    return 'Mavuika';
  });

  const [isCapturingRadiance, setIsCapturingRadiance] = useState<boolean>(() => {
    return !!editingWish?.isCapturingRadiance;
  });

  // Only used when there is no preceding 5★ record on this banner (oldest pull in history)
  const [isInitialGuaranteed, setIsInitialGuaranteed] = useState<boolean>(() => {
    return editingWish
      ? Boolean(editingWish.isGuaranteed)
      : !!wishBannerStats[bannerType]?.isGuaranteed;
  });

  // Preceding 5★ chronologically on the same banner (handles edit vs add direction accurately)
  const prevBannerRecord = useMemo(
    () => getPrecedingBannerWish(wishHistory, bannerType, editingWish?.id),
    [wishHistory, bannerType, editingWish]
  );

  // For chronicled banner only
  const [chronicledRateUp, setChronicledRateUp] = useState<boolean>(() => {
    return editingWish ? editingWish.isRateUp : true;
  });

  const [pity, setPity] = useState<number>(() => {
    if (editingWish) return editingWish.pity;
    const currentP = wishBannerStats[bannerType]?.currentPity || 0;
    return currentP > 0 ? currentP : bannerType === 'weapon' ? 65 : 75;
  });

  const [autoResetPity, setAutoResetPity] = useState<boolean>(() => {
    return !editingWish;
  });

  const maxPity = bannerType === 'weapon' ? 80 : 90;

  // Merge static 5-star database with live online catalog (Yatta API) and HoYoLAB roster
  const mergedCharacters = useMemo(
    () => getMergedGacha5StarCharacters(characters, dynamicWishCharacters),
    [characters, dynamicWishCharacters]
  );
  const mergedWeapons = useMemo(
    () => getMergedGacha5StarWeapons(characters, dynamicWishWeapons),
    [characters, dynamicWishWeapons]
  );

  // Base 5-star items per banner
  const baseItems = useMemo(() => {
    let items: Array<{
      name: string;
      nameVi: string;
      icon: string;
      itemType: 'character' | 'weapon';
      isStandard: boolean;
    }>;

    if (bannerType === 'character') {
      items = mergedCharacters.map((c) => ({
        name: c.name,
        nameVi: c.nameVi,
        itemType: 'character' as const,
        icon: c.avatarUrl,
        isStandard: c.isStandard,
      }));
    } else if (bannerType === 'weapon') {
      items = mergedWeapons.map((w) => ({
        name: w.name,
        nameVi: w.nameVi,
        itemType: 'weapon' as const,
        icon: w.avatarUrl,
        isStandard: w.isStandard,
      }));
    } else {
      // Chronicled or Standard
      const chars = mergedCharacters.map((c) => ({
        name: c.name,
        nameVi: c.nameVi,
        itemType: 'character' as const,
        icon: c.avatarUrl,
        isStandard: c.isStandard,
      }));
      const weps = mergedWeapons.map((w) => ({
        name: w.name,
        nameVi: w.nameVi,
        itemType: 'weapon' as const,
        icon: w.avatarUrl,
        isStandard: w.isStandard,
      }));
      items = [...chars, ...weps];
    }

    // Preserve currently edited item if not already in the list
    if (
      editingWish &&
      !items.some(
        (i) =>
          normalizeWishSearchKey(i.name) === normalizeWishSearchKey(editingWish.name) ||
          normalizeWishSearchKey(i.nameVi) === normalizeWishSearchKey(editingWish.nameVi || editingWish.name)
      )
    ) {
      items = [
        {
          name: editingWish.name,
          nameVi: editingWish.nameVi || editingWish.name,
          icon: editingWish.icon,
          itemType: editingWish.itemType,
          isStandard: !editingWish.isRateUp && !editingWish.isCapturingRadiance,
        },
        ...items,
      ];
    }

    return items;
  }, [bannerType, mergedCharacters, mergedWeapons, editingWish]);

  // Filter 5-star items using debounced search
  const selectableItems = useMemo(() => {
    const qClean = normalizeWishSearchKey(debouncedSearch.trim());
    const isSearching = qClean.length > 0;

    return baseItems.filter((item) => {
      // Match search query
      if (isSearching) {
        return itemMatchesQuery(item.name, item.nameVi, qClean);
      }

      // Standard banner defaults to standard items when not searching
      if (bannerType === 'standard') {
        const isStdChar =
          item.itemType === 'character' &&
          (item.isStandard ||
            STANDARD_5STAR_CHARACTERS.some(
              (s) =>
                normalizeWishSearchKey(s) === normalizeWishSearchKey(item.name) ||
                normalizeWishSearchKey(s) === normalizeWishSearchKey(item.nameVi)
            ));
        const isStdWep =
          item.itemType === 'weapon' &&
          (item.isStandard ||
            STANDARD_5STAR_WEAPONS.some(
              (s) =>
                normalizeWishSearchKey(s) === normalizeWishSearchKey(item.name) ||
                normalizeWishSearchKey(s) === normalizeWishSearchKey(item.nameVi)
            ));
        if (!isStdChar && !isStdWep) return false;
      }

      return true;
    });
  }, [baseItems, debouncedSearch, bannerType]);

  // Selected item object
  const selectedItemObj = useMemo(() => {
    return (
      baseItems.find((i) => i.name === selectedItemName || i.nameVi === selectedItemName) ||
      selectableItems[0] ||
      baseItems[0]
    );
  }, [baseItems, selectedItemName, selectableItems]);

  const handleSelectItem = useCallback((item: { name: string; nameVi: string }) => {
    setSelectedItemName(item.nameVi || item.name);
    setIsCapturingRadiance(false);
  }, []);

  // Automatic determination of rate-up vs standard loss
  const isSelectedStandard = useMemo(() => {
    if (!selectedItemObj) return false;

    if (bannerType === 'character') {
      return (
        selectedItemObj.isStandard ||
        STANDARD_5STAR_CHARACTERS.some(
          (s) =>
            normalizeWishSearchKey(s) === normalizeWishSearchKey(selectedItemObj.name) ||
            normalizeWishSearchKey(s) === normalizeWishSearchKey(selectedItemObj.nameVi)
        )
      );
    }
    if (bannerType === 'weapon') {
      return (
        selectedItemObj.isStandard ||
        STANDARD_5STAR_WEAPONS.some(
          (s) =>
            normalizeWishSearchKey(s) === normalizeWishSearchKey(selectedItemObj.name) ||
            normalizeWishSearchKey(s) === normalizeWishSearchKey(selectedItemObj.nameVi)
        )
      );
    }
    return false;
  }, [selectedItemObj, bannerType]);

  const effectiveGuaranteed = useMemo(() => {
    if (bannerType === 'standard' || isCapturingRadiance) return false;
    return prevBannerRecord ? !prevBannerRecord.isRateUp : isInitialGuaranteed;
  }, [bannerType, isCapturingRadiance, prevBannerRecord, isInitialGuaranteed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemObj) return;

    // Determine rateUp status automatically
    let isRateUp = true;
    if (bannerType === 'character' || bannerType === 'weapon') {
      isRateUp = !isSelectedStandard || isCapturingRadiance;
    } else if (bannerType === 'chronicled') {
      isRateUp = chronicledRateUp;
    } else {
      isRateUp = true;
    }

    const wasGuaranteed =
      bannerType !== 'standard' && isRateUp && !isCapturingRadiance
        ? effectiveGuaranteed
        : false;

    const recordData: Omit<WishRecord, 'id'> = {
      name: selectedItemObj.name,
      nameVi: selectedItemObj.nameVi,
      icon: selectedItemObj.icon,
      itemType: selectedItemObj.itemType,
      rarity: 5,
      bannerType,
      pity: Math.max(1, Math.min(maxPity, pity)),
      date: editingWish?.date || new Date().toISOString().split('T')[0],
      isRateUp,
      isCapturingRadiance: bannerType === 'character' ? isCapturingRadiance : false,
      isGuaranteed: wasGuaranteed,
      notes: editingWish?.notes || '',
    };

    if (editingWish) {
      updateWishRecord(editingWish.id, recordData);
    } else {
      addWishRecord(recordData, autoResetPity);
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-page-transition"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto liquid-glass rounded-3xl border border-white/15 p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.85)] text-slate-100 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500/20 to-purple-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white tracking-wide">
                  {editingWish ? 'Chỉnh Sửa Lần Nổ' : 'Thêm Lần Nổ Cầu Nguyện'}
                </h2>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300">
                  Banner {BANNER_NAMES[bannerType]}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 1. Chọn Vật Phẩm 5★ */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Chọn Vật Phẩm 5★ ({selectableItems.length})
              </label>

              {/* Search Box with instant typing */}
              <div className="relative w-44 sm:w-56">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm tên, bí danh (Homa, Raiden...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-2.5 py-1 text-xs bg-white/[0.06] border border-white/[0.1] rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-400/50"
                />
              </div>
            </div>

            {/* Selection Grid (Optimized with React.memo, lazy decoding and smooth layout animation) */}
            <div
              ref={gridRef}
              className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 min-h-[200px] max-h-64 sm:max-h-72 overflow-y-auto p-2 rounded-2xl bg-black/25 border border-white/[0.06]"
            >
              {selectableItems.length === 0 ? (
                <div className="col-span-full py-8 text-center text-xs text-slate-400 space-y-1">
                  <div>Không tìm thấy vật phẩm 5★ nào khớp với &quot;{debouncedSearch}&quot;</div>
                  <div className="text-[10px] text-slate-500">
                    Thử tìm bằng tiếng Anh, viết liền hoặc không dấu (vd: homa, hutao, doan thao...)
                  </div>
                </div>
              ) : (
                selectableItems.map((item) => {
                  const isSelected =
                    selectedItemObj &&
                    (selectedItemObj.name === item.name || selectedItemObj.nameVi === item.nameVi);
                  return (
                    <GachaItemCard
                      key={`${item.itemType}-${item.name}`}
                      name={item.name}
                      nameVi={item.nameVi}
                      icon={item.icon}
                      isStandard={item.isStandard}
                      isSelected={isSelected}
                      showStandardBadge={bannerType !== 'standard'}
                      onSelect={handleSelectItem}
                    />
                  );
                })
              )}
            </div>

            {/* Selected item details summary chip */}
            {selectedItemObj && (
              <div className="flex items-center justify-between text-xs px-2.5 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-[11px]">Đang chọn:</span>
                  <span className="font-bold text-amber-300">
                    {selectedItemObj.nameVi || selectedItemObj.name} (5★)
                  </span>
                  {selectedItemObj.name !== selectedItemObj.nameVi && (
                    <span className="text-[10px] text-slate-500">({selectedItemObj.name})</span>
                  )}
                </div>
                <span className="text-[10px] text-slate-500">
                  {selectableItems.length} kết quả
                </span>
              </div>
            )}
          </div>

          {/* 2. Tự Động Xét Bảo Hiểm / Trúng Rate */}
          {selectedItemObj && (
            <>
              {bannerType === 'character' && (
                <div className="p-3 rounded-2xl bg-black/25 border border-white/[0.08] flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Kết quả 5★:</span>
                    {isSelectedStandard ? (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Lệch Rate (Nhân vật thường) → Lần sau BẢO HIỂM</span>
                      </span>
                    ) : effectiveGuaranteed ? (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
                        <Shield className="w-3.5 h-3.5" />
                        <span>Bảo Hiểm</span>
                      </span>
                    ) : (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Trúng Rate (Nhân vật giới hạn)</span>
                      </span>
                    )}
                  </div>

                  {/* Action toggles for non-standard 5★ */}
                  {!isSelectedStandard && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {!prevBannerRecord && !isCapturingRadiance && (
                        <button
                          type="button"
                          onClick={() => setIsInitialGuaranteed(!isInitialGuaranteed)}
                          className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                            isInitialGuaranteed
                              ? 'bg-indigo-500/25 text-indigo-200 border-indigo-400/50'
                              : 'bg-white/[0.04] text-slate-400 border-white/[0.08] hover:text-indigo-300'
                          }`}
                          title="Chuyển đổi nếu lần nổ đầu tiên này dùng bảo hiểm từ trước"
                        >
                          <Shield className="w-3.5 h-3.5" />
                          <span>{isInitialGuaranteed ? '✓ Bảo Hiểm' : 'Bảo Hiểm?'}</span>
                        </button>
                      )}

                      {!effectiveGuaranteed && (
                        <button
                          type="button"
                          onClick={() => setIsCapturingRadiance(!isCapturingRadiance)}
                          className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                            isCapturingRadiance
                              ? 'radiance-badge text-white border-pink-400'
                              : 'bg-white/[0.04] text-slate-400 border-white/[0.08] hover:text-pink-300'
                          }`}
                          title="Nhấn nếu lần này nổ ra nhờ hiệu ứng Bắt Lấy Ánh Sáng"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{isCapturingRadiance ? '✓ Bắt Lấy Ánh Sáng' : 'Bắt Lấy Ánh Sáng?'}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {bannerType === 'weapon' && (
                <div className="p-3 rounded-2xl bg-black/25 border border-white/[0.08] flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Kết quả 5★:</span>
                    {isSelectedStandard ? (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Lệch Rate (Vũ khí thường) → Lần sau BẢO HIỂM</span>
                      </span>
                    ) : effectiveGuaranteed ? (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
                        <Shield className="w-3.5 h-3.5" />
                        <span>Bảo Hiểm</span>
                      </span>
                    ) : (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Trúng Rate (Vũ khí giới hạn)</span>
                      </span>
                    )}
                  </div>

                  {!isSelectedStandard && !prevBannerRecord && (
                    <button
                      type="button"
                      onClick={() => setIsInitialGuaranteed(!isInitialGuaranteed)}
                      className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                        isInitialGuaranteed
                          ? 'bg-indigo-500/25 text-indigo-200 border-indigo-400/50'
                          : 'bg-white/[0.04] text-slate-400 border-white/[0.08] hover:text-indigo-300'
                      }`}
                      title="Chuyển đổi nếu lần nổ đầu tiên này dùng bảo hiểm từ trước"
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>{isInitialGuaranteed ? '✓ Bảo Hiểm' : 'Bảo Hiểm?'}</span>
                    </button>
                  )}
                </div>
              )}

              {bannerType === 'chronicled' && (
                <div className="p-3 rounded-2xl bg-black/25 border border-white/[0.08] flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">Kết quả Cầu Nguyện Sử Ký:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setChronicledRateUp(true)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        chronicledRateUp
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : 'bg-white/[0.04] text-slate-400 border-white/[0.08]'
                      }`}
                    >
                      ✓ Trúng Rate
                    </button>
                    <button
                      type="button"
                      onClick={() => setChronicledRateUp(false)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        !chronicledRateUp
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                          : 'bg-white/[0.04] text-slate-400 border-white/[0.08]'
                      }`}
                    >
                      ✕ Lệch Rate
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* 3. Số Roll Nổ (Pity) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Số Roll Nổ 5★ (Pity)
              </label>
              <span className="text-xs font-bold text-amber-300">
                {pity} / {maxPity}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPity((prev) => Math.max(1, prev - 1))}
                className="w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 font-bold flex items-center justify-center cursor-pointer border border-white/[0.08]"
              >
                -
              </button>
              <input
                type="number"
                min={1}
                max={maxPity}
                value={pity}
                onChange={(e) => setPity(Number(e.target.value))}
                className="flex-1 py-2 text-center text-sm font-bold bg-white/[0.06] border border-white/[0.12] rounded-xl text-white focus:outline-none focus:border-amber-400/50"
                required
              />
              <button
                type="button"
                onClick={() => setPity((prev) => Math.min(maxPity, prev + 1))}
                className="w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 font-bold flex items-center justify-center cursor-pointer border border-white/[0.08]"
              >
                +
              </button>
            </div>

            {/* Quick chips */}
            <div className="flex items-center gap-1.5 pt-1">
              <span className="text-[10px] text-slate-500">Mốc nhanh:</span>
              {[10, 45, bannerType === 'weapon' ? 65 : 75, maxPity].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setPity(val)}
                  className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 border border-white/[0.08] cursor-pointer"
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Tự Động Reset Pity */}
          {!editingWish && (
            <label className="flex items-center gap-2 cursor-pointer pt-1 text-xs text-slate-300 select-none">
              <input
                type="checkbox"
                checked={autoResetPity}
                onChange={(e) => setAutoResetPity(e.target.checked)}
                className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0 cursor-pointer"
              />
              <span>Tự động đặt lại Pity hiện tại của banner này về 0</span>
            </label>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-[0_4px_16px_rgba(245,158,11,0.35)] transition-all cursor-pointer active:scale-95"
            >
              {editingWish ? 'Lưu Thay Đổi' : 'Xác Nhận Thêm'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const AddWishModal: React.FC<AddWishModalProps> = ({
  isOpen,
  onClose,
  editingWish,
  defaultBanner = 'character',
}) => {
  if (!isOpen) return null;

  return createPortal(
    <AddWishDialog
      key={editingWish ? editingWish.id : `new-${defaultBanner}`}
      onClose={onClose}
      editingWish={editingWish}
      defaultBanner={defaultBanner}
    />,
    document.body
  );
};
