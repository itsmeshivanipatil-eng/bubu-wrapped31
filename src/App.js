import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const slides = [
    {
      title: 'Bubu Wrapped 2026 💗',
      text: 'Your year. According to me.'
    },
    {
      title: 'Most Played Person 🎧',
      text: 'Who took up most of my headspace this year?',
      reveal: 'you. like a song on loop that never got old.'
    },
    {
      title: 'Top Genre 🌷',
      text: 'What genre are you in my life?',
      reveal: 'comfort-pop. chaotic, warm, addictive, impossible to skip.'
    },
    {
      title: 'Longest Streak 🔥',
      text: 'What stayed constant this year?',
      reveal: 'you showing up. even on the weird days, the off days, the nothing days.'
    },
    {
      title: 'Most Replayed Memory 📼',
      text: 'What moment keeps replaying?',
      reveal: 'the stupid laughs. the serious talks. the random moments that became important.'
    },
    {
      title: 'Top Lyric 🎶',
      text: 'What line reminds me of you?',
      reveal: 'the kind that feels simple at first and hits harder later.'
    },
    {
      title: 'Listening Time ⏳',
      text: 'What did I spend the most time on?',
      reveal: 'thinking, talking, laughing, existing with you in some way.'
    },
    {
      title: 'Hidden Gem ✨',
      text: 'What’s rare about you?',
      reveal: 'you make people feel safe without trying. that’s rarer than you think.'
    },
    {
      title: 'Favorite Track 💌',
      text: 'What’s my favorite part about you?',
      reveal: 'everything, bubu.'
    },
    {
      title: 'Your Impact 📊',
      text: 'How much space do you take in my life?',
      reveal: 'more than numbers can measure. enough to change it.'
    },
    {
      title: 'Final Wrapped 🎂',
      text: 'Your birthday message is ready.',
      reveal: 'Happy 21st, my love. I was so proud of you when you said you had started loving yourself. I know even bigger moments are on their way. You already know how much I love you. May you get everything your heart desires and more. And I hope we stay together long enough for me to watch all your success unfold.'
    },
    {
      title: 'Bonus Track 🎙️',
      text: 'one last thing. press play.',
      audio: 'https://files.catbox.moe/ztaqdy.aac'
    }
  ];

  const current = slides[currentSlide];

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
    setRevealed(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
    setRevealed(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-rose-100 to-red-100 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute top-8 flex gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide ? 'w-12 bg-pink-500' : 'w-4 bg-pink-200'
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl w-full bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-10 text-center space-y-6"
        >
          <p className="text-pink-500 text-sm uppercase tracking-widest font-semibold">
            Bubu Wrapped
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight break-words">
            {current.title}
          </h1>

          <p className="text-lg md:text-xl leading-relaxed text-gray-700">
            {current.text}
          </p>

          {current.reveal && !revealed && (
            <button
              onClick={() => setRevealed(true)}
              className="rounded-2xl mt-4 px-6 py-3 bg-pink-500 text-white font-medium hover:opacity-90"
            >
              Tap to Reveal 💌
            </button>
          )}

          {revealed && current.reveal && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lg text-pink-600 font-medium"
            >
              {current.reveal}
            </motion.p>
          )}

          {current.audio && (
            <div className="mt-6">
              <audio controls preload="metadata" className="w-full rounded-xl">
                <source src={current.audio} type="audio/aac" />
                Your browser does not support the audio element.
              </audio>
            </div>
          )}

          <div className="text-3xl animate-pulse">♡</div>
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-4 mt-10">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="px-6 py-3 rounded-2xl bg-white shadow-md disabled:opacity-50"
        >
          Back
        </button>
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="px-6 py-3 rounded-2xl bg-pink-500 text-white shadow-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
