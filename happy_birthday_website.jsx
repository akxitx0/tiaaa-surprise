import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function HappyBirthdayTiaaa() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-400 via-pink-500 to-red-500 flex items-center justify-center p-6">
      <Card className="w-full max-w-2xl text-center shadow-2xl rounded-2xl bg-white/90 backdrop-blur-lg">
        <CardContent className="p-10 space-y-6">
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-extrabold text-rose-600"
          >
            💖 Happy Birthday TIAAA 💖
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-gray-700 leading-relaxed"
          >
            Today is all about celebrating someone who somehow manages to
            look amazing, stay kind, and still make everyone smile effortlessly. ✨
            
            Honestly, the world got a little more interesting the day you were
            born. I hope this year brings you success, happiness, and maybe a
            few more reasons to smile (especially because of me 😉).
          </motion.p>

          <Button
            onClick={() => setShowMessage(true)}
            className="text-lg px-6 py-3 rounded-2xl bg-rose-500 hover:bg-rose-600"
          >
            Click for Something Special 💌
          </Button>

          {showMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mt-6 text-xl font-semibold text-rose-600 leading-relaxed"
            >
              🌸 TIAAA, you have this rare vibe that’s hard to ignore.
              Stay confident, keep shining, and don’t be surprised if someone
              secretly thinks you’re their favorite person. 🌸
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}