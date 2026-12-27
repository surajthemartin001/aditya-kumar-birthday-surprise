import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Compass,
  Crown,
  Feather,
  Gift,
  Heart,
  PackageOpen,
  RotateCcw,
  Smile,
  Sparkles,
  Star,
  Sun,
  X,
} from 'lucide-react';
import { musicEngine } from '../utils/musicEngine';
import { ConfettiBurst } from './ConfettiBurst';

interface SurpriseGift {
  id: number;
  num: string;
  packetLabel: string;
  category: string;
  title: string;
  icon: typeof Gift;
  accent: string;
  headline: string;
  body: string[];
  highlight?: string;
  isGrand?: boolean;
}

const TEN_GIFTS: SurpriseGift[] = [
  {
    id: 1,
    num: '01',
    packetLabel: 'पहला उपहार',
    category: 'खुशियों की सौग़ात',
    title: 'अनगिनत मुस्कानों का पैकेट',
    icon: Sun,
    accent: 'from-[#f5e2ba] to-[#d9a74c]',
    headline: 'हर सुबह उम्मीद और सुकून लेकर आए',
    body: [
      'आदित्य, जीवन के हर दिन में तुम्हारे चेहरे पर एक सच्ची मुस्कान बनी रहे।',
      'छोटी-छोटी ख़ुशियाँ, अच्छे पल और दिल का चैन — यही सबसे बड़ी दौलत हैं।',
    ],
    highlight: '“सूरज की पहली किरण जैसी हो हर सुबह तुम्हारी, और हर शाम सुकून की चादर ओढ़े।”',
  },
  {
    id: 2,
    num: '02',
    packetLabel: 'दूसरा उपहार',
    category: 'अनमोल शायरी',
    title: 'ज़िंदगी की ख़ूबसूरत शायरी',
    icon: Feather,
    accent: 'from-[#c4b5fd] to-[#7c5cff]',
    headline: 'ज़िंदगी को खुलकर जीने का नाम है आज',
    body: [
      '“हर मोड़ पर मिले तुमको खुशियों का पैग़ाम,',
      'हर ख्वाब हो पूरा, रोशन हो तुम्हारा नाम।',
      'हँसते रहो, खिलखिलाते रहो, यूँ ही आगे बढ़ते रहो,',
      'तुम्हारी हर सुबह हो बेहद ख़ास, और हर शाम बेमिसाल!”',
    ],
    highlight: '— जन्मदिन मुबारक हो, आदित्य कुमार',
  },
  {
    id: 3,
    num: '03',
    packetLabel: 'तीसरा उपहार',
    category: 'सेहत और शांति',
    title: 'मन की शांति और अच्छी सेहत की दुआ',
    icon: Heart,
    accent: 'from-[#fecdd3] to-[#f472b6]',
    headline: 'अच्छी सेहत ही सबसे बड़ा वरदान है',
    body: [
      'जीवन में चाहे कितनी भी भागदौड़ क्यों न हो, तुम्हारा मन शांत रहे और शरीर स्वस्थ रहे।',
      'तुम्हारे आसपास हमेशा सकारात्मक ऊर्जा, सच्चा साथ और सुकून भरा माहौल रहे।',
    ],
    highlight: 'दुआ है: तनाव कम हो, आराम पूरा हो, और ज़िंदगी में ताज़गी हमेशा बनी रहे।',
  },
  {
    id: 4,
    num: '04',
    packetLabel: 'चौथा उपहार',
    category: 'सफलता का सुनहरा टिकट',
    title: 'आत्मविश्वास और कामयाबी का पैकेट',
    icon: Award,
    accent: 'from-[#fde68a] to-[#f59e0b]',
    headline: 'सुनहरा टिकट: बेमिसाल सफलता के नाम',
    body: [
      'आने वाला हर नया अध्याय तुम्हारे लिए नए मौके, नई सीख और नई ऊँचाइयाँ लेकर आए।',
      'अपने ऊपर हमेशा भरोसा रखना — तुम्हारी मेहनत और हौसला हर मंज़िल तक पहुँचाएगा।',
    ],
    highlight: '“मंज़िलें उन्हें ही मिलती हैं जिनके सपनों में जान होती है।”',
  },
  {
    id: 5,
    num: '05',
    packetLabel: 'पाँचवाँ उपहार',
    category: 'हँसी का तोहफ़ा',
    title: 'दिल खोलकर हँसने का संदेश',
    icon: Smile,
    accent: 'from-[#bae6fd] to-[#38bdf8]',
    headline: 'ख़ुशी किसी ख़ास दिन की मोहताज नहीं',
    body: [
      'कभी-कभी थोड़ा रुककर गहरी साँस लेना, अपनी पसंद का कुछ करना और दिल खोलकर हँसना बहुत ज़रूरी होता है।',
      'इस साल तुम्हें हँसने, मुस्कुराने और गर्व महसूस करने के अनगिनत कारण मिलें।',
    ],
    highlight: 'आज का नियम: कोई चिंता नहीं — सिर्फ़ खुशियाँ, आराम और जश्न!',
  },
  {
    id: 6,
    num: '06',
    packetLabel: 'छठा उपहार',
    category: 'जीने का ख़ूबसूरत अंदाज़',
    title: 'ज़िंदगी के 3 सुनहरे मंत्र',
    icon: Compass,
    accent: 'from-[#a7f3d0] to-[#34d399]',
    headline: 'संतुलित और खुशहाल जीवन के लिए',
    body: [
      '१. कल की फ़िक्र से ज़्यादा आज के ख़ूबसूरत पलों को जीना।',
      '२. अपनी तुलना किसी और से नहीं, बल्कि हर दिन अपने बीते कल से बेहतर बनना।',
      '३. चाहे हालात कैसे भी हों, अपने दिल की अच्छाई और उम्मीद को कभी न छोड़ना।',
    ],
    highlight: 'सरल रहो, ख़ुश रहो, और हर दिन कुछ नया सीखते रहो।',
  },
  {
    id: 7,
    num: '07',
    packetLabel: 'सातवाँ उपहार',
    category: 'उम्मीद और हौसला',
    title: 'सपनों के पंख वाला पैकेट',
    icon: Star,
    accent: 'from-[#e9d5ff] to-[#a78bfa]',
    headline: 'बड़े सपने देखो और उन्हें खुलकर जियो',
    body: [
      'हर बड़ा सफ़र एक छोटे कदम से शुरू होता है। तुम्हारी सोच, तुम्हारी हिम्मत और तुम्हारा जज़्बा तुम्हें बहुत आगे ले जाएँगे।',
      'दुआ है कि तुम्हारा हर नेक सपना धीरे-धीरे हक़ीक़त बनता चला जाए।',
    ],
    highlight: '“सितारे उन्हीं को चमकते दिखते हैं, जो आसमान की तरफ़ देखने का हौसला रखते हैं।”',
  },
  {
    id: 8,
    num: '08',
    packetLabel: 'आठवाँ उपहार',
    category: 'दोस्ताना सलाम',
    title: 'दिल से शुभकामनाओं का पैग़ाम',
    icon: Sparkles,
    accent: 'from-[#fed7aa] to-[#fb923c]',
    headline: 'क्योंकि अच्छे लोग ज़िंदगी को ख़ास बनाते हैं',
    body: [
      'यह छोटा-सा डिजिटल गिफ्ट इस बात की याद दिलाने के लिए है कि तुम सच में ख़ास हो और ढेर सारी खुशियों के हक़दार हो।',
      'ज़िंदगी तुम्हें हमेशा सच्चे लोग, अच्छे अनुभव और प्यारे पल देती रहे।',
    ],
    highlight: 'हमेशा यूँ ही आगे बढ़ते रहो और अपनी चमक बनाए रखो!',
  },
  {
    id: 9,
    num: '09',
    packetLabel: 'नौवाँ उपहार',
    category: 'नए साल की दुआ',
    title: 'सुनहरे भविष्य का ख़ज़ाना',
    icon: Gift,
    accent: 'from-[#f5d0fe] to-[#d946ef]',
    headline: 'हर आने वाला पल पिछले से बेहतर हो',
    body: [
      'नया साल, नई ऊर्जा, नई उमंग — तुम्हारी ज़िंदगी की किताब का हर नया पन्ना ख़ूबसूरत कहानियों से भरा हो।',
      'जहाँ भी जाओ, मान-सम्मान, प्यार और सकारात्मकता तुम्हारे साथ चले।',
    ],
    highlight: '27 दिसंबर — हमेशा एक नई, सुनहरी शुरुआत का प्रतीक बने।',
  },
  {
    id: 10,
    num: '10',
    packetLabel: 'महा-सरप्राइज़',
    category: 'शाही सुनहरा लिफ़ाफ़ा',
    title: 'दसवाँ और सबसे ख़ास उपहार',
    icon: Crown,
    accent: 'from-[#fff6d6] via-[#e5c07b] to-[#b88d44]',
    headline: 'आदित्य कुमार के लिए जीवन भर की शुभकामनाएँ!',
    body: [
      '“जीना है तो खुलकर जियो, हर पल को त्योहार बनाओ,',
      'हार-जीत तो आती-जाती है, बस मुस्कान अपनी बचाए रखो।',
      'तुम्हारी राहों में फूल बिछें, आसमान में नाम चमके,',
      'और ज़िंदगी तुम्हें हर वो ख़ुशी दे जिसकी तुम उम्मीद रखते हो!”',
    ],
    highlight: 'ढेर सारी शुभकामनाओं सहित — तुम्हारा दोस्त, सूरज कुमार',
    isGrand: true,
  },
];

export function SceneGifts() {
  const [unlockedIds, setUnlockedIds] = useState<number[]>([]);
  const [activeGift, setActiveGift] = useState<SurpriseGift | null>(null);
  const [confettiKey, setConfettiKey] = useState(0);

  const unlockedCount = unlockedIds.length;
  const allUnlocked = unlockedCount === TEN_GIFTS.length;
  const progressPercent = (unlockedCount / TEN_GIFTS.length) * 100;

  const openGift = (gift: SurpriseGift) => {
    const isNew = !unlockedIds.includes(gift.id);
    if (isNew) {
      setUnlockedIds((prev) => [...prev, gift.id]);
    }
    setActiveGift(gift);
    setConfettiKey((k) => k + 1);
    musicEngine.playCelebrationChime();
  };

  const unlockAll = () => {
    setUnlockedIds(TEN_GIFTS.map((g) => g.id));
    setConfettiKey((k) => k + 1);
    musicEngine.playCelebrationChime();
  };

  const resetAll = () => {
    setUnlockedIds([]);
    setActiveGift(null);
  };

  return (
    <section
      id="scene-gifts"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
      aria-labelledby="gifts-heading"
    >
      <ConfettiBurst triggerKey={confettiKey} />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className="text-xs font-medium tracking-[0.28em] text-[#e5c07b] sm:text-sm"
          >
            ख़ास सरप्राइज़ पैकेट्स
          </motion.p>

          <motion.h2
            id="gifts-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-3 font-serif text-[clamp(2rem,6vw,3.5rem)] font-semibold leading-[1.2] text-[#f8f6f2]"
          >
            आदित्य के लिए <span className="text-gold-shimmer">10 अनमोल गिफ्ट्स</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="mt-4 text-[15px] font-light leading-relaxed text-[#d4cee0] sm:text-base"
          >
            हर पैकेट के अंदर एक अलग शुभकामना, शायरी या जीवन के लिए ख़ास संदेश छुपा है।
            एक-एक करके दसों गिफ्ट्स को टैप करके अनलॉक करें!
          </motion.p>
        </div>

        {/* Unlock Progress Bar */}
        <div className="luxury-glass mx-auto mt-10 max-w-xl rounded-2xl px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium sm:text-sm">
            <span className="inline-flex items-center gap-2 text-[#f5e2ba]">
              <Gift className="h-4 w-4 text-[#e5c07b]" />
              <span>अनलॉक किए गए गिफ्ट्स: {unlockedCount} / 10</span>
            </span>

            <div className="flex items-center gap-2">
              {!allUnlocked && (
                <button
                  id="unlock-all-gifts-btn"
                  type="button"
                  onClick={unlockAll}
                  className="rounded-full border border-[#e5c07b]/35 bg-[#e5c07b]/12 px-3 py-1 text-[11px] font-medium text-[#f5e2ba] transition hover:bg-[#e5c07b]/25"
                >
                  सभी खोलें
                </button>
              )}
              {unlockedCount > 0 && (
                <button
                  id="reset-gifts-btn"
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#cfc9dc] transition hover:border-[#e5c07b]/40 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>फिर से पैक करें</span>
                </button>
              )}
            </div>
          </div>

          <div
            className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-valuenow={unlockedCount}
            aria-valuemin={0}
            aria-valuemax={10}
            aria-label="अनलॉक किए गए गिफ्ट्स की प्रगति"
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#7c5cff] via-[#e5c07b] to-[#fff0c9]"
              initial={false}
              animate={{ width: `${Math.max(allUnlocked ? 100 : 2, progressPercent)}%` }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        {/* All-10-Unlocked Celebration Banner */}
        <AnimatePresence>
          {allUnlocked && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="gift-packet-grand mx-auto mt-6 max-w-2xl rounded-2xl px-6 py-4 text-center"
            >
              <p className="inline-flex items-center gap-2 font-serif text-lg font-medium text-[#fff0c9] sm:text-xl">
                <Crown className="h-5 w-5 text-[#e5c07b]" />
                <span>बधाई हो आदित्य! तुमने सभी 10 अनमोल गिफ्ट्स खोल लिए हैं!</span>
              </p>
              <p className="mt-1 text-xs text-[#e5d9bd]">
                तुम किसी भी गिफ्ट पर फिर से टैप करके उसे दोबारा पढ़ सकते हो।
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 10 Interactive Gift Packets Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {TEN_GIFTS.map((gift, idx) => {
            const isOpen = unlockedIds.includes(gift.id);
            const Icon = isOpen ? PackageOpen : gift.icon;
            return (
              <motion.button
                key={gift.id}
                id={`gift-packet-${gift.id}`}
                type="button"
                onClick={() => openGift(gift)}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.055, 0.45),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className={`group relative flex min-h-[168px] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-2xl p-4 text-center transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b] sm:min-h-[188px] sm:p-5 ${
                  gift.isGrand
                    ? 'gift-packet-grand'
                    : isOpen
                      ? 'luxury-glass border-[#e5c07b]/50'
                      : 'gift-packet'
                }`}
                aria-label={`${gift.packetLabel}: ${isOpen ? gift.title + ' (खुल चुका है, फिर पढ़ें)' : 'खोलने के लिए टैप करें'}`}
              >
                {/* Decorative vertical + horizontal ribbon on wrapped boxes */}
                {!isOpen && (
                  <>
                    <div
                      className="pointer-events-none absolute inset-y-0 left-1/2 w-[10px] -translate-x-1/2 bg-gradient-to-b from-[#fff2cc]/25 via-[#e5c07b]/30 to-[#b88d44]/20"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 top-[46%] h-[8px] -translate-y-1/2 bg-gradient-to-r from-[#b88d44]/15 via-[#e5c07b]/32 to-[#b88d44]/15"
                      aria-hidden="true"
                    />
                  </>
                )}

                {/* Number & Status Row */}
                <div className="relative z-10 flex w-full items-center justify-between">
                  <span className="font-serif text-sm font-semibold tracking-widest text-[#f5e2ba]/85">
                    {gift.num}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      isOpen
                        ? 'bg-[#e5c07b]/22 text-[#fff0c9]'
                        : 'bg-white/10 text-[#dfd9ea]'
                    }`}
                  >
                    {isOpen ? 'खुल गया' : gift.isGrand ? 'महा-गिफ्ट' : 'बंद'}
                  </span>
                </div>

                {/* Central Gift Bow / Unlocked Icon */}
                <div
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gift.accent} text-[#0a0814] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </div>

                {/* Label */}
                <div className="relative z-10 mt-2">
                  <p className="font-serif text-sm font-semibold leading-snug text-[#f8f6f2] sm:text-[15px]">
                    {isOpen ? gift.category : gift.packetLabel}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#d4cee0]">
                    {isOpen ? 'दोबारा पढ़ें' : 'खोलने के लिए टैप करें'}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Opened Gift Modal Reveal */}
      <AnimatePresence>
        {activeGift && (
          <motion.div
            key="gift-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGift(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04040a]/82 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="active-gift-title"
          >
            <motion.div
              key={activeGift.id}
              initial={{ opacity: 0, scale: 0.86, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 18 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-lg overflow-hidden rounded-[28px] p-6 text-center sm:p-9 ${
                activeGift.isGrand ? 'gift-packet-grand' : 'letter-surface'
              }`}
            >
              {/* Inner hairline border */}
              <div
                className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#e5c07b]/20"
                aria-hidden="true"
              />

              <button
                id="close-gift-modal-btn"
                type="button"
                onClick={() => setActiveGift(null)}
                aria-label="गिफ्ट बंद करें"
                className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#e5e0ec] transition hover:border-[#e5c07b]/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative z-10 flex flex-col items-center">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${activeGift.accent} text-[#0a0814] shadow-[0_12px_32px_rgba(229,192,123,0.35)]`}
                >
                  <activeGift.icon className="h-8 w-8" strokeWidth={1.8} />
                </div>

                <p className="mt-5 text-[11px] font-medium tracking-[0.26em] text-[#e5c07b] uppercase">
                  उपहार {activeGift.num} · {activeGift.category}
                </p>

                <h3
                  id="active-gift-title"
                  className="text-gold-shimmer mt-2 font-serif text-2xl font-semibold leading-snug sm:text-3xl"
                >
                  {activeGift.title}
                </h3>

                <p className="mt-2 font-serif text-base italic text-[#f5e2ba] sm:text-lg">
                  {activeGift.headline}
                </p>

                <div className="my-5 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#e5c07b]/60 to-transparent" />

                <div className="space-y-2.5 text-[15px] leading-relaxed text-[#f0ebf5] sm:text-base">
                  {activeGift.body.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                {activeGift.highlight && (
                  <p className="mt-6 rounded-2xl border border-[#e5c07b]/25 bg-[#e5c07b]/[0.08] px-4 py-3 font-serif text-[15px] italic text-[#f5e2ba] sm:text-base">
                    {activeGift.highlight}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  {activeGift.id < TEN_GIFTS.length && (
                    <button
                      type="button"
                      onClick={() => openGift(TEN_GIFTS[activeGift.id])}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e5c07b]/55 bg-gradient-to-r from-[#2c1a54] to-[#1e143a] px-6 py-2.5 text-xs font-medium text-[#fff4d4] transition hover:border-[#f5e2ba] hover:shadow-[0_0_24px_rgba(229,192,123,0.35)]"
                    >
                      <Gift className="h-4 w-4 text-[#e5c07b]" />
                      <span>अगला गिफ्ट खोलें ({TEN_GIFTS[activeGift.id].num})</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveGift(null)}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-medium text-[#e4e0eb] transition hover:border-[#e5c07b]/40 hover:text-white"
                  >
                    {activeGift.id === TEN_GIFTS.length ? 'शानदार! बंद करें' : 'वापस सभी गिफ्ट्स पर'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
