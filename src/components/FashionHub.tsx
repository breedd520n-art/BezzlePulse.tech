import { useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Crown,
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
import { UniversalShareBar } from './UniversalShareBar';
import { SHAATYAAD_SHOES_CATALOG } from './ShaatyaadFootwearBlowup';
import type { FashionBrandCategory, FashionPiece } from '../types';
import { buildPayPalCheckoutUrl } from '../utils/paypalEmailRail';

interface FashionHubProps {
  pieces: FashionPiece[];
  onAddPiece: (piece: Omit<FashionPiece, 'id' | 'createdAtMs'>) => void;
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
  onBackToHome?: () => void;
}

const AMAZE_STORE_URL = 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent';
const BENABLE_PROFILE_URL = 'https://benable.com/NerdRus';
const BENABLE_INVITE_URL = 'https://benable.com/i/1PRJQ';

const BENABLE_LISTS = [
  { label: 'Trending Fashions', url: 'https://benable.com/NerdRus/trending-fashions-99' },
  { label: 'Tech', url: 'https://benable.com/NerdRus/tech-97' },
  { label: 'SUVs, Cars & Trucks', url: 'https://benable.com/NerdRus/suvs-cars-and-trucks-bc' },
  { label: 'Beauty & Skin Care', url: 'https://benable.com/NerdRus/beauty-and-skin-care-f7' },
  { label: 'Offers & Deals', url: 'https://benable.com/NerdRus/offers-and-deals-bc' },
  { label: 'Trading Brokers & Apps (28 Official Sponsors)', url: 'https://benable.com/NerdRus/trading-brokers-and-apps-18' },
];

const SHAATYAAD_FASHION_PIECES: FashionPiece[] = SHAATYAAD_SHOES_CATALOG.map((shoe, idx) => ({
  id: `shaatyaad-${shoe.id}`,
  brandName: 'Shaatyaad · Made in Jamaica',
  pieceTitle: shoe.name,
  category: 'Local Jamaican Streetwear',
  priceUsd: shoe.priceNum,
  imageUrl: shoe.imageUrl,
  creatorName: 'Shaat Yaad (Clarendon, JA)',
  creatorHandle: '@shaatyaad',
  description: shoe.description,
  shopUrl: shoe.productUrl,
  visibility: 'public',
  createdAtMs: Date.now() - 60000 * (idx + 1),
}));

const INITIAL_FASHION_CATALOG: FashionPiece[] = [
  ...SHAATYAAD_FASHION_PIECES,
  {
    id: 'amaze-bishmeezy-vivid-blue-hoodie',
    brandName: 'Bezzle Bezzle Ent · Amaze',
    pieceTitle: 'Bishmeezy — All-Over Print Unisex Hoodie (Vivid Blue)',
    category: 'Bezzle Bezzle Ent',
    priceUsd: 69.99,
    imageUrl: '/assets/aistudio/IMG-20261223-WA0002_74ff64c3.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Featured in "Bishmeezy Out Now!!!" 3D Superstar Video! Vivid Blue all-over print edition. Promo code: 2CA6D7PELB ($6.00 OFF).',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent',
    visibility: 'public',
    createdAtMs: Date.now() - 1800000 * 1,
  },
  {
    id: 'amaze-bishmeezy-classic-crewneck',
    brandName: 'Bezzle Bezzle Ent · Amaze',
    pieceTitle: 'Bishmeezy — Unisex Classic Crewneck Sweatshirt (Black · Code 2CA6D7PELB)',
    category: 'Bezzle Bezzle Ent',
    priceUsd: 32.99,
    imageUrl: '/assets/aistudio/IMG-20261223-WA0004_bf3a98cb.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Featured in the "Role Out...!!!!" Worldwide Video! Use promo code 2CA6D7PELB for $6.00 OFF at Bezzle Bezzle ENT.',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent',
    visibility: 'public',
    createdAtMs: Date.now() - 1800000 * 2,
  },
  {
    id: 'amaze-street-mechanic-sweatshirt',
    brandName: 'Bezzle Bezzle Ent · Amaze',
    pieceTitle: 'Street Mechanic Bishmeezy Edition — Unisex Crew Neck Sweatshirt',
    category: 'Bezzle Bezzle Ent',
    priceUsd: 34.11,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/baf1061d-6976-4b7b-8d4c-ccab05c01ac1/3207dde9a211bc49b7255b59a5db022f8bfbdc4b6d91efa8839f04bde5adeb69.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Street Wear',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/street-mechanic-bishmeezy-edition',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 1,
  },
  {
    id: 'amaze-street-mechanic-hoodie',
    brandName: 'Bezzle Bezzle Ent · Amaze',
    pieceTitle: 'Street Mechanic Bishmeezy Edition — Unisex Heavy Blend Hoodie',
    category: 'Bezzle Bezzle Ent',
    priceUsd: 38.78,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/fca17d14-9cd8-4dea-a814-3e923afdf032/2c96d547905c97ade292e12e361385312f6bae7524a63f6a3e15b9d971df5207.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Official Street Mechanic Bishmeezy Edition heavyweight blend hoodie from Bezzle Bezzle Ent.',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/street-mechanic-bishmeezy-edition-2',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 2,
  },
  {
    id: 'amaze-urban-escape-sweatshirt',
    brandName: 'Bezzle Bezzle Ent · Amaze',
    pieceTitle: 'Urban Street Escape Bishmeezy Edition — Unisex Crew Neck Sweatshirt',
    category: 'Bezzle Bezzle Ent',
    priceUsd: 34.11,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/6cc0bc39-cef0-4c40-880a-7bb7648fc449/bad8d262aeb116ea7fb186bb3b85be2a828b6786aa14dc43e38009c2e78110db.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Classic Fashion... Comfy 😊',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/urban-street-escape-bishmeezy-edition-3',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 3,
  },
  {
    id: 'amaze-urban-escape-hoodie',
    brandName: 'Bezzle Bezzle Ent · Amaze',
    pieceTitle: 'Urban Street Escape Bishmeezy Edition — Unisex Premium Pullover Hoodie',
    category: 'Bezzle Bezzle Ent',
    priceUsd: 39.33,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/2d13ce2f-2ea9-41d5-8e88-06038e694e97/99393f1ef246cc3aa7918ea0516caacadde25958013e4db65903fa13b44b4345.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Trending Fashions',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/urban-street-escape-bishmeezy-edition-2',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 4,
  },
  {
    id: 'amaze-urban-escape-cap',
    brandName: 'Bezzle Bezzle Ent · Amaze',
    pieceTitle: 'Urban Street Escape Bishmeezy Edition — 5 Panel Cap',
    category: 'Bezzle Bezzle Ent',
    priceUsd: 26.37,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/52f6e958-bf4c-47f3-a6d7-62a85c5a64a3/a1d7a39f131cbb7dd1d7722db90a6868d34884191e39634dbd2740c9d00c4055.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Trending Fashions',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/urban-street-escape-bishmeezy-edition',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 5,
  },
  {
    id: 'amaze-spliff-boss-long-sleeve',
    brandName: 'Bezzle Bezzle Ent · Amaze',
    pieceTitle: '1 Spliff Boss by Bishmeezy — Unisex Garment-Dyed Heavyweight Long Sleeve Shirt',
    category: 'Bezzle Bezzle Ent',
    priceUsd: 44.84,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/1314bc4e-00cc-4492-a55a-745084df91b8/4013bec8cf258662d457f6ea14e62a6c73d046bf1a3e5426d6cff7c7a530f3cd.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Spliff Moment 🔥🔥🔥',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/1-spliff-boss-by-bishmeezy',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 6,
  },
  {
    id: 'amaze-money-bee-zip-hoodie',
    brandName: 'Money Bee · Amaze Commerce',
    pieceTitle: 'Money Bee by Bishmeezy — Unisex Heavy Blend Zip Hoodie',
    category: 'Amaze Commerce',
    priceUsd: 51.74,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/35041ff6-b602-4394-9f86-4be0bd5e4fc6/3d72d1dbe90c6e071464a1c8dc1e93ad4f67ea8495b425148bc75eb79d08270f.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Weather Down 🔥🔥🔥 💯💯💯',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/money-bee-by-bishmeezy-5',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 7,
  },
  {
    id: 'amaze-money-bee-hoodie',
    brandName: 'Money Bee · Amaze Commerce',
    pieceTitle: 'Money Bee by Bishmeezy — Unisex Heavy Blend Hoodie',
    category: 'Amaze Commerce',
    priceUsd: 38.78,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/760d1a81-0d79-48ec-85e5-0d9da0725c89/e95b25cc01c1f1aaea49603a9d601ee116c2fc2eb21d7a544ad2a26c3800af90.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Swarm Edition 🔥🔥🔥🔥 💯',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/money-bee-by-bishmeezy-2',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 8,
  },
  {
    id: 'amaze-money-bee-sweatshirt',
    brandName: 'Money Bee · Amaze Commerce',
    pieceTitle: 'Money Bee by Bishmeezy — Unisex Crew Neck Sweatshirt',
    category: 'Amaze Commerce',
    priceUsd: 34.11,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/bcc70bf2-0683-46d0-8894-9d62cfaf00c5/25de9f496ddbe7860c1a8cf667334100b8c50937c149bc8496bcf56e636a2e28.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Attractions Fashions',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/money-bee-by-bishmeezy',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 9,
  },
  {
    id: 'amaze-money-bee-staple-tee',
    brandName: 'Money Bee · Amaze Commerce',
    pieceTitle: 'Money Bee by Bishmeezy — Unisex Staple T-Shirt',
    category: 'Amaze Commerce',
    priceUsd: 26.76,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/eb876ad1-f3e8-4102-9b18-8ab266501cdf/9c8bd0b891dd88385cec7aadd24e6afa0d41d24e3500dc0c96897e5f68b409fa.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Cool 🐝😎',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/money-bee-by-bishmeezy-7',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 10,
  },
  {
    id: 'amaze-money-bee-softstyle-tee',
    brandName: 'Money Bee · Amaze Commerce',
    pieceTitle: 'Money Bee by Bishmeezy — Unisex Basic Softstyle T-Shirt',
    category: 'Amaze Commerce',
    priceUsd: 24.92,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/cd695e6a-9aae-44f1-8393-a81f4d1fd192/982909c2e0bbd42f01ce5157eb74d1de492d7318f8ea8ab98d70764e507a9027.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Soft Tees 🔥🔥🔥 💯💯💯🤩',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/money-bee-by-bishmeezy-6',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 11,
  },
  {
    id: 'amaze-money-bee-slides',
    brandName: 'Money Bee · Amaze Commerce',
    pieceTitle: "Money Bee by Bishmeezy — Men's Slides",
    category: 'Amaze Commerce',
    priceUsd: 55.26,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/e92f1046-0208-42d7-af8a-7e914cfaa805/fdfec1b5524821df18e8b22a99092100c4162b88f3dab38c30b8771867ecf9ed.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Money Bee Slides 🔥🔥🔥 💯💥',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/money-bee-by-bishmeezy-4',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 12,
  },
  {
    id: 'amaze-money-bee-backpack',
    brandName: 'Money Bee · Amaze Commerce',
    pieceTitle: 'Money Bee by Bishmeezy — All-Over Print Backpack',
    category: 'Amaze Commerce',
    priceUsd: 55.62,
    imageUrl: 'https://scknahadzvkxdxilgapm.supabase.co/storage/v1/object/public/alpha-public/optimized/1358ca1c-ebdd-4354-99cb-c9c57d46c275/listing-mockups/9b04a7b5-650e-4b3b-afbb-1353d741fd3d/e0227a39b8056e4999c1aac0f1a5e03bdde35998eed0a0c97378696d98f7c99e.webp',
    creatorName: 'Bishmeezy & Bezzle',
    creatorHandle: '@bishmeezy',
    description: 'Money Bee 💰💰💰 Bags 🔥🔥🔥💯',
    shopUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent/money-bee-by-bishmeezy-3',
    visibility: 'public',
    createdAtMs: Date.now() - 3600000 * 13,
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
  const [promoCopied, setPromoCopied] = useState<boolean>(false);

  const handleCopyFashionPromo = async () => {
    try {
      await navigator.clipboard?.writeText('2CA6D7PELB');
      setPromoCopied(true);
      onToast?.('Promo code 2CA6D7PELB copied ($6.00 OFF Bezzle Bezzle ENT)!');
      window.setTimeout(() => setPromoCopied(false), 2400);
    } catch {
      onToast?.('Promo Code: 2CA6D7PELB ($6.00 OFF)');
    }
  };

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
            <a
              href={AMAZE_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrackAnalytics?.('amaze_store_open', 'Opened full Amaze Commerce store', 1)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-teal-300/40 text-white font-bold text-xs sm:text-sm backdrop-blur-sm transition-all whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-teal-300 shrink-0" />
              <span>Shop Full Store (13 Pieces)</span>
              <ExternalLink className="w-3.5 h-3.5 text-teal-200 shrink-0" />
            </a>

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

        <div className="relative z-10 mt-6 pt-5 border-t border-white/10">
          <UniversalShareBar
            title="Bezzle Bezzle Ent & Amaze Commerce Fashion Showcase (13 Official Pieces)"
            url={AMAZE_STORE_URL}
            variant="dark"
            label="Share Store:"
            showPulseLogoBtn
            onToast={onToast}
            onShare={(platform) =>
              onTrackAnalytics?.('fashion_store_share', `Shared fashion store via ${platform}`, 1)
            }
          />
        </div>
      </section>

      {/* Bishmeezy x Bezzle Bezzle ENT Superstar Merch Video Banner */}
      <section
        aria-label="Bishmeezy and Bezzle Bezzle ENT Superstar Merch Video Banner"
        className="rounded-3xl border-2 border-[#f5c542]/70 bg-gradient-to-br from-[#230c0e] via-[#0a2318] to-[#04100b] p-5 sm:p-7 text-white shadow-2xl space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#f5c542]">
              <Crown className="w-4 h-4 fill-[#f5c542]" />
              Bishmeezy × Bezzle Bezzle ENT · Superstar Video Merch Drops
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Watch Both Superstar Commercials &amp; Save $6.00
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80">
              Featuring the <strong className="text-white">All-Over Print Vivid Blue Hoodie ($69.99)</strong> and <strong className="text-white">Unisex Classic Crewneck ($32.99)</strong> — apply code <span className="font-mono font-black text-[#f5c542]">2CA6D7PELB</span> at checkout.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopyFashionPromo()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#f5c542] hover:brightness-105 text-[#071c14] text-xs font-black cursor-pointer whitespace-nowrap"
            >
              {promoCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {promoCopied ? 'Copied 2CA6D7PELB!' : 'Copy Code: 2CA6D7PELB ($6 OFF)'}
            </button>
            <a
              href={AMAZE_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrackAnalytics?.('fashion_superstar_store', 'Opened Bezzle Bezzle ENT merch from video banner', 1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold whitespace-nowrap"
            >
              Shop Merch Drops
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden bg-black/60 border border-white/15 flex flex-col">
            <div className="aspect-[16/10] bg-black">
              <video
                src="/assets/aistudio/FB_VID_8949084691215158606_2fa24d5b.mp4"
                poster="/assets/aistudio/avatar_0c89ecc8.png"
                controls
                preload="metadata"
                loop
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            </div>
            <div className="p-3.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-black text-[#f5c542]">Bishmeezy Out Now!!! (3D Premiere)</p>
                <p className="text-[11px] text-white/80">All-Over Print Unisex Hoodie · Vivid Blue · $69.99</p>
              </div>
              <span className="text-xs font-mono-num font-black text-emerald-300">$69.99</span>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden bg-black/60 border border-white/15 flex flex-col">
            <div className="aspect-[16/10] bg-black">
              <video
                src="/assets/aistudio/FB_VID_4419206922954435981_68a29945.mp4"
                poster="/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg"
                controls
                preload="metadata"
                loop
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            </div>
            <div className="p-3.5 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-black text-[#1db954]">Role Out...!!!! Worldwide Video</p>
                <p className="text-[11px] text-white/80">Unisex Classic Crewneck · Black · Code 2CA6D7PELB</p>
              </div>
              <span className="text-xs font-mono-num font-black text-[#f5c542]">$32.99</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benable Curated Lists & Brand Earnings Banner */}
      <section
        aria-label="Benable Curated Collections and Brand Earnings"
        className="rounded-3xl border border-amber-400/50 bg-gradient-to-r from-amber-950/75 via-[#12221D] to-[#04100E] p-6 text-white shadow-xl space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              Joel Oakley (@NerdRus) on Benable · 6 Curated Lists
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
              Trusted Recommendations &amp; Earnings from 40,000+ Brands
            </h2>
            <p className="text-xs sm:text-sm text-teal-100/80 leading-relaxed">
              Browse Joel Oakley&apos;s curated Benable storefront across fashion, tech, autos, beauty, deals, and trading—or join Benable with invite code <span className="font-bold text-amber-300">1PRJQ</span> to build your own lists.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BENABLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrackAnalytics?.('benable_profile_click', 'Viewed @NerdRus Benable Profile', 1)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-amber-300/45 text-white font-bold text-xs sm:text-sm transition-all whitespace-nowrap cursor-pointer"
            >
              <User className="w-4 h-4 text-amber-300 shrink-0" />
              <span>View @NerdRus Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-200 shrink-0" />
            </a>

            <a
              href={BENABLE_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrackAnalytics?.('benable_join_click', 'Joined Benable via 1PRJQ', 1)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-black text-xs sm:text-sm shadow-[0_0_24px_rgba(245,158,11,0.5)] transition-transform hover:scale-105 whitespace-nowrap cursor-pointer"
            >
              <span>Join Benable (1PRJQ)</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200/80 mr-1">
            Curated Lists:
          </span>
          {BENABLE_LISTS.map((list) => (
            <a
              key={list.url}
              href={list.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrackAnalytics?.('benable_list_click', list.label, 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/35 hover:bg-amber-400 hover:text-[#1A0D02] border border-white/15 hover:border-amber-300 text-xs font-semibold text-teal-50 transition-colors whitespace-nowrap"
            >
              <span>{list.label}</span>
              <ExternalLink className="w-3 h-3 opacity-75 shrink-0" />
            </a>
          ))}
        </div>

        <div className="pt-3 border-t border-white/10">
          <UniversalShareBar
            title="Joel Oakley (@NerdRus) on Benable — 6 Curated Recommendation Lists"
            url={BENABLE_PROFILE_URL}
            variant="dark"
            label="Share @NerdRus:"
            onToast={onToast}
            onShare={(platform) =>
              onTrackAnalytics?.('benable_share', `Shared Benable via ${platform}`, 1)
            }
          />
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
        {filteredPieces.map((piece) => {
          const isStudioMockup = piece.imageUrl.includes('supabase.co');

          return (
            <div
              key={piece.id}
              className="group rounded-3xl border border-[#E3DAC9] bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div
                className={`relative aspect-[4/5] overflow-hidden ${
                  isStudioMockup ? 'bg-[#F4F4F5]' : 'bg-[#0A2220]'
                }`}
              >
                <img
                  src={piece.imageUrl}
                  alt={piece.pieceTitle}
                  className={`w-full h-full transition-transform duration-700 ${
                    isStudioMockup
                      ? 'object-contain p-4 pt-14 group-hover:scale-105'
                      : 'object-cover group-hover:scale-105'
                  }`}
                  referrerPolicy="no-referrer"
                />
                {!isStudioMockup && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                )}

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-teal-300 border border-teal-400/30 truncate">
                    {piece.brandName}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-teal-400 text-[#03141F] text-xs font-extrabold shadow-md shrink-0">
                    ${piece.priceUsd.toFixed(2)}
                  </span>
                </div>

                {!isStudioMockup && (
                  <div className="absolute bottom-4 left-4 right-4 space-y-1 pointer-events-none">
                    <p className="text-[11px] text-amber-300 font-medium">
                      {piece.creatorName} ({piece.creatorHandle})
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                      {piece.pieceTitle}
                    </h3>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  {isStudioMockup && (
                    <>
                      <p className="text-[11px] font-semibold text-[#0F766E]">
                        {piece.creatorName} ({piece.creatorHandle})
                      </p>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#0B2523] leading-snug">
                        {piece.pieceTitle}
                      </h3>
                    </>
                  )}
                  <p className="text-xs text-[#526562] line-clamp-2 leading-relaxed">
                    {piece.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#E3DAC9]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#526562] truncate">
                      {piece.category}
                    </span>

                    {piece.shopUrl ? (
                      <a
                        href={piece.shopUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          onToast?.(`Opening Amaze Commerce store for "${piece.pieceTitle}"`);
                          onTrackAnalytics?.('fashion_cart_add', piece.pieceTitle, piece.priceUsd);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                        <span>View on Amaze</span>
                        <ExternalLink className="w-3 h-3 text-teal-200 shrink-0" />
                      </a>
                    ) : (
                      <a
                        href={buildPayPalCheckoutUrl({
                          itemName: `${piece.brandName} — ${piece.pieceTitle}`,
                          amountUsd: piece.priceUsd,
                          customRef: piece.id,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          onToast?.(`Opening PayPal checkout for "${piece.pieceTitle}" ($${piece.priceUsd.toFixed(2)})`);
                          onTrackAnalytics?.('fashion_paypal_checkout', piece.pieceTitle, piece.priceUsd);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-white shrink-0" />
                        <span>Pay via PayPal</span>
                        <ExternalLink className="w-3 h-3 text-sky-100 shrink-0" />
                      </a>
                    )}
                  </div>

                  <UniversalShareBar
                    title={`${piece.pieceTitle} — $${piece.priceUsd.toFixed(2)}`}
                    url={piece.shopUrl}
                    imageUrl={piece.imageUrl}
                    targetId={piece.id}
                    variant="compact-light"
                    onToast={onToast}
                    onShare={(platform) =>
                      onTrackAnalytics?.('fashion_piece_share', `${piece.pieceTitle} via ${platform}`, 1)
                    }
                  />
                </div>
              </div>
            </div>
          );
        })}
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
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white border border-[#E3DAC9] p-6 sm:p-8 text-[#0B2523] shadow-2xl max-h-[90dvh] overflow-y-auto">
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
