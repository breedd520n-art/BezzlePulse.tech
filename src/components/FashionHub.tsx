import { useState } from 'react';
import {
  Award,
  Check,
  ExternalLink,
  Flame,
  Globe,
  Heart,
  Image as ImageIcon,
  Plus,
  Search,
  Shirt,
  ShoppingBag,
  Sparkles,
  Tag,
  User,
  X,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import type { FashionBrandCategory, FashionPiece } from '../types';

interface FashionHubProps {
  pieces: FashionPiece[];
  onAddPiece: (piece: Omit<FashionPiece, 'id' | 'createdAtMs'>) => void;
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
  onBackToHome?: () => void;
}

const INITIAL_FASHION_CATALOG: FashionPiece[] = [
  {
    id: 'fash-moneybee-00',
    brandName: 'Money Bee (Amaze Commerce)',
    pieceTitle: 'Money Bee x Amaze Signature Gold Hoodie',
    category: 'Amaze Commerce',
    priceUsd: 135,
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    creatorName: 'Money Bee & Amaze',
    creatorHandle: '@moneybeeamaze',
    description: 'Exclusive Money Bee luxury streetwear drop on Amaze Commerce featuring metallic gold embroidery and heavy fleece.',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 2,
  },
  {
    id: 'fash-amaze-01',
    brandName: 'Amaze Commerce',
    pieceTitle: 'Amaze Gold Signature Tracksuit',
    category: 'Amaze Commerce',
    priceUsd: 120,
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    creatorName: 'Joel Oakley',
    creatorHandle: '@amazecommerce',
    description: 'Premium luxury streetwear tracksuit engineered by Amaze Commerce and Bezzle Bezzle Ent for Kingston nightlife.',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 4,
  },
  {
    id: 'fash-bezzle-02',
    brandName: 'Bezzle Bezzle Ent.',
    pieceTitle: 'BezzlePulse Neon Glow Hoodie',
    category: 'Bezzle Bezzle Ent',
    priceUsd: 85,
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    creatorName: 'Bezzle Creator Squad',
    creatorHandle: '@bezzlebezzle',
    description: 'Heavyweight organic cotton hoodie featuring the iconic BezzlePulse neon emblem on the chest and back.',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 12,
  },
  {
    id: 'fash-bensherman-03',
    brandName: 'Ben Sherman',
    pieceTitle: 'Mod Target Polo & Harrington Jacket',
    category: 'Ben Sherman',
    priceUsd: 110,
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    creatorName: 'Ben Sherman Heritage',
    creatorHandle: '@bensherman',
    description: 'Classic British mod tailoring featuring signature target tipping and premium cotton piqué.',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 24,
  },
  {
    id: 'fash-penguin-04',
    brandName: 'Original Penguin',
    pieceTitle: 'The Earl Heritage Polo Shirt',
    category: 'Original Penguin',
    priceUsd: 80,
    imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
    creatorName: 'Original Penguin',
    creatorHandle: '@originalpenguin',
    description: 'Iconic retro golf and leisure polo with Pete the Penguin embroidered insignia.',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 48,
  },
  {
    id: 'fash-local-05',
    brandName: 'Kingston Wave',
    pieceTitle: 'Downtown Trenchtown Silk Shirt',
    category: 'Local Jamaican Streetwear',
    priceUsd: 95,
    imageUrl: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
    creatorName: 'Marcus Kingston',
    creatorHandle: '@kingstonwave',
    description: 'Vibrant tropical print shirt celebrating the spirit of Trenchtown and Kingston fashion culture.',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 72,
  },
  {
    id: 'fash-global-06',
    brandName: 'Stone Island',
    pieceTitle: 'Compass Badge Technical Overshirt',
    category: 'Global Top Brand',
    priceUsd: 295,
    imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
    creatorName: 'Global Archive',
    creatorHandle: '@stoneisland',
    description: 'Garment-dyed technical overshirt with detachable compass badge.',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 96,
  },
];

export function FashionHub({
  pieces,
  onAddPiece,
  onToast,
  onTrackAnalytics,
  onBackToHome,
}: FashionHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);

  // Form state for community creator showcase
  const [brandName, setBrandName] = useState<string>('');
  const [pieceTitle, setPieceTitle] = useState<string>('');
  const [category, setCategory] = useState<FashionBrandCategory>('Community Creator');
  const [priceUsd, setPriceUsd] = useState<string>('65');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [creatorName, setCreatorName] = useState<string>('');
  const [creatorHandle, setCreatorHandle] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  const allPieces = [...INITIAL_FASHION_CATALOG, ...pieces];

  const filteredPieces = allPieces.filter((p) => {
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      p.pieceTitle.toLowerCase().includes(q) ||
      p.brandName.toLowerCase().includes(q) ||
      p.creatorName.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });

  const handleOpenUpload = () => {
    setBrandName('');
    setPieceTitle('');
    setCategory('Community Creator');
    setPriceUsd('65');
    setImageUrl('');
    setCreatorName('');
    setCreatorHandle('');
    setDescription('');
    setIsUploadModalOpen(true);
  };

  const handleSavePiece = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pieceTitle.trim() || !brandName.trim()) {
      onToast?.('Please enter piece title and brand name.');
      return;
    }

    onAddPiece({
      brandName: brandName.trim(),
      pieceTitle: pieceTitle.trim(),
      category,
      priceUsd: Math.max(5, parseFloat(priceUsd) || 50),
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
      creatorName: creatorName.trim() || 'Independent Creator',
      creatorHandle: creatorHandle.trim() || '@creator',
      description: description.trim() || 'Custom showcase piece uploaded to Bezzle & Amaze Fashion Gallery.',
      isUserSubmission: true,
      visibility: 'public',
    });

    setIsUploadModalOpen(false);
    onToast?.('✨ Your fashion piece was successfully published to the gallery!');
    onTrackAnalytics?.('fashion_piece_publish', `${brandName} — ${pieceTitle}`, 1);
  };

  return (
    <div id="fashion-hub" className="space-y-8 pb-16">
      <TropicalLeafCorners variant="dark" size="lg" />

      {/* Hero Header */}
      <section
        aria-label="Bezzle & Amaze Fashion Gallery Hero"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-teal-500/35 bg-gradient-to-br from-[#041517] via-[#092425] to-[#040D10] text-white p-6 sm:p-10 shadow-[0_28px_72px_-24px_rgba(4,21,23,0.85)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full bg-teal-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-teal-400/20 border border-teal-400/40 text-xs font-black uppercase tracking-wider text-teal-300">
              <Shirt className="w-4 h-4 text-amber-300 shrink-0" />
              Amaze Commerce &amp; Bezzle Bezzle Ent.
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance">
              Global &amp; Local Fashion Showcase
            </h1>

            <p className="text-sm sm:text-base text-teal-100/85 leading-relaxed">
              Explore signature apparel from Amaze Commerce and Bezzle Bezzle Ent, iconic global brands like Ben Sherman and Original Penguin, vibrant local Kingston streetwear, and independent creator pieces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleOpenUpload}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-teal-400 to-cyan-400 hover:brightness-105 text-[#03141F] font-black text-xs sm:text-sm shadow-[0_0_24px_rgba(45,212,191,0.45)] transition-transform hover:scale-105 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Showcase Your Piece (1 or 2 Items)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {[
            'All',
            'Amaze Commerce',
            'Bezzle Bezzle Ent',
            'Ben Sherman',
            'Original Penguin',
            'Global Top Brand',
            'Local Jamaican Streetwear',
            'Community Creator',
          ].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0B2523] text-white shadow-sm'
                  : 'bg-white hover:bg-[#FAF7F0] text-[#526562] border border-[#E3DAC9]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#526562]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search brands, titles, creators..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-[#E3DAC9] text-xs text-[#0B2523] placeholder-[#526562] focus:outline-2 focus:outline-[#0F766E]"
          />
        </div>
      </div>

      {/* Fashion Pieces Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPieces.map((piece) => (
          <div
            key={piece.id}
            className="group rounded-3xl border border-[#E3DAC9] bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative aspect-[4/5] bg-[#0A2220] overflow-hidden">
              <img
                src={piece.imageUrl}
                alt={piece.pieceTitle}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-teal-300 border border-teal-400/30">
                  {piece.brandName}
                </span>
                <span className="px-3 py-1 rounded-lg bg-teal-400 text-[#03141F] text-xs font-extrabold shadow-md">
                  ${piece.priceUsd}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 space-y-1 pointer-events-none">
                <p className="text-[11px] text-amber-300 font-medium">
                  {piece.creatorName} ({piece.creatorHandle})
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                  {piece.pieceTitle}
                </h3>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <p className="text-xs text-[#526562] line-clamp-2 leading-relaxed">
                {piece.description}
              </p>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E3DAC9]">
                <span className="text-[11px] font-mono text-[#526562]">
                  {piece.category}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    onToast?.(`Added "${piece.pieceTitle}" by ${piece.brandName} to your cart!`);
                    onTrackAnalytics?.('fashion_cart_add', piece.pieceTitle, piece.priceUsd);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-teal-300" />
                  Order Piece
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPieces.length === 0 && (
        <div className="text-center py-16 bg-white border border-[#E3DAC9] rounded-3xl space-y-3">
          <Shirt className="w-12 h-12 text-[#526562] mx-auto opacity-50" />
          <h3 className="font-display text-lg font-bold text-[#0B2523]">No fashion pieces found</h3>
          <p className="text-xs text-[#526562]">Try adjusting your category filter or search query.</p>
        </div>
      )}

      {/* Upload / Showcase Modal */}
      {isUploadModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Showcase Your Piece"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
        >
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white border border-[#E3DAC9] p-6 sm:p-8 text-[#0B2523] shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E3DAC9] pb-4 mb-5">
              <div className="space-y-0.5">
                <h3 className="font-display text-xl font-bold text-[#0B2523]">
                  Showcase Your Piece
                </h3>
                <p className="text-xs text-[#526562]">
                  Upload 1 or 2 pieces of your clothing brand for the community showcase.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="w-9 h-9 rounded-full bg-[#FAF7F0] hover:bg-[#EFE7D6] flex items-center justify-center text-[#0B2523] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePiece} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0B2523]">Brand Name</label>
                  <input
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g. Kingston Stitch"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#0B2523]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0B2523]">Piece Title</label>
                  <input
                    type="text"
                    required
                    value={pieceTitle}
                    onChange={(e) => setPieceTitle(e.target.value)}
                    placeholder="e.g. Sunset Graphic Tee"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#0B2523]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0B2523]">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as FashionBrandCategory)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#0B2523]"
                  >
                    <option value="Community Creator">Community Creator</option>
                    <option value="Amaze Commerce">Amaze Commerce</option>
                    <option value="Bezzle Bezzle Ent">Bezzle Bezzle Ent</option>
                    <option value="Local Jamaican Streetwear">Local Jamaican Streetwear</option>
                    <option value="Global Top Brand">Global Top Brand</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0B2523]">Price (USD)</label>
                  <input
                    type="number"
                    required
                    min="5"
                    max="5000"
                    value={priceUsd}
                    onChange={(e) => setPriceUsd(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#0B2523]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0B2523]">Creator Name</label>
                  <input
                    type="text"
                    required
                    value={creatorName}
                    onChange={(e) => setCreatorName(e.target.value)}
                    placeholder="e.g. Jahmiele Styles"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#0B2523]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0B2523]">Creator Handle</label>
                  <input
                    type="text"
                    required
                    value={creatorHandle}
                    onChange={(e) => setCreatorHandle(e.target.value)}
                    placeholder="e.g. @jahmielestyles"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#0B2523]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#0B2523]">Image URL (Photo)</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/... (optional)"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#0B2523]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#0B2523]">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the fabric, fit, and style of your piece..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#0B2523]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E3DAC9]">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#FAF7F0] hover:bg-[#EFE7D6] text-[#0B2523] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-extrabold bg-[#0B2523] hover:bg-[#0F766E] text-white shadow-md cursor-pointer"
                >
                  Publish Piece to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
