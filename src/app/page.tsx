import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block bg-amber-950/30 border border-amber-600 px-4 py-2 rounded-full mb-4">
            <p className="text-amber-400 font-bold text-sm">✨ NEW UPDATE: Advanced Combat System!</p>
          </div>
          <h1 className="text-6xl font-bold text-amber-500 mb-4">
            Samurai Harashi
          </h1>
          <p className="text-2xl text-zinc-300 max-w-2xl mx-auto">
            Master devastating combo attacks and survive endless waves in this fast-paced action game
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden bg-zinc-900 border-amber-600 border-2 shadow-2xl">
            <div className="aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center relative overflow-hidden">
              {/* Game preview/hero image */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555400427-5e91559e1026?w=1200')] bg-cover bg-center opacity-20" />
              <div className="relative z-10 text-center space-y-6 p-8">
                <div className="text-8xl">⚔️</div>
                <h2 className="text-4xl font-bold text-amber-400">
                  Chain Combos, Unleash Power
                </h2>
                <p className="text-xl text-zinc-300">
                  New: 3-Hit Combos • Stamina System • Boss Battles
                </p>
              </div>
            </div>
            
            <div className="p-8 space-y-6">
              {/* NEW FEATURES HIGHLIGHT */}
              <div className="bg-gradient-to-r from-amber-950/50 to-amber-900/30 border border-amber-600 rounded-lg p-6">
                <h3 className="text-2xl font-bold text-amber-400 mb-4 text-center">🆕 What's New in This Update</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">⚡</span>
                      <div>
                        <p className="font-bold text-amber-400">3-Hit Combo System</p>
                        <p className="text-sm text-zinc-300">Chain attacks for 80% more damage!</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🎯</span>
                      <div>
                        <p className="font-bold text-amber-400">Combo Counter & Multipliers</p>
                        <p className="text-sm text-zinc-300">Build streaks for 5x score bonuses</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">💪</span>
                      <div>
                        <p className="font-bold text-amber-400">Stamina Management</p>
                        <p className="text-sm text-zinc-300">Strategic resource system</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">👑</span>
                      <div>
                        <p className="font-bold text-amber-400">Epic Boss Waves</p>
                        <p className="text-sm text-zinc-300">Every 5th wave spawns powerful bosses</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🎁</span>
                      <div>
                        <p className="font-bold text-amber-400">Power-ups</p>
                        <p className="text-sm text-zinc-300">Health, stamina, and score boosts</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">💥</span>
                      <div>
                        <p className="font-bold text-amber-400">Visual Effects</p>
                        <p className="text-sm text-zinc-300">Screen shake, particles, slash trails</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-zinc-800 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">🎮</div>
                  <h3 className="font-semibold text-amber-400 mb-1">Deep Combat</h3>
                  <p className="text-sm text-zinc-400">Master timing & combos</p>
                </div>
                
                <div className="bg-zinc-800 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">🌊</div>
                  <h3 className="font-semibold text-amber-400 mb-1">Endless Waves</h3>
                  <p className="text-sm text-zinc-400">Progressive difficulty scaling</p>
                </div>
                
                <div className="bg-zinc-800 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">⚡</div>
                  <h3 className="font-semibold text-amber-400 mb-1">Tactical Gameplay</h3>
                  <p className="text-sm text-zinc-400">Manage stamina & resources</p>
                </div>
              </div>

              <div className="bg-zinc-800 p-6 rounded-lg space-y-3">
                <h3 className="text-xl font-semibold text-amber-400">Core Features:</h3>
                <div className="grid md:grid-cols-2 gap-2 text-zinc-300">
                  <div>
                    <p className="font-semibold text-amber-400 mb-1">Combat System:</p>
                    <ul className="space-y-1 text-sm">
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> 3-hit combo chain attacks
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Combo counter with score multipliers
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Stamina-based attack & dash system
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Invincible dash mechanic
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-amber-400 mb-1">Game Content:</p>
                    <ul className="space-y-1 text-sm">
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> 3 enemy types with unique AI
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Boss waves every 5 levels
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Progressive wave scaling
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Power-up drops (health, stamina, score)
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-amber-400 mb-1">Visual & Audio:</p>
                    <ul className="space-y-1 text-sm">
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Dynamic camera shake on hits
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Particle effects for attacks
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Slash trail animations
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Dynamic retro sound effects
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-amber-400 mb-1">Progression:</p>
                    <ul className="space-y-1 text-sm">
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Score tracking with high scores
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Combo-based scoring system
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Enemy stagger mechanics
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-amber-500">▸</span> Detailed HUD & stats display
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/samurai-harashi" className="flex-1">
                  <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white text-xl py-6 shadow-lg">
                    Play Now ⚔️
                  </Button>
                </Link>
                
                <Link href="/game-guide" className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full border-amber-600 text-amber-500 hover:bg-amber-950 py-6"
                  >
                    <BookOpen className="mr-2 h-5 w-5" />
                    Complete Guide
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          <Card id="controls" className="mt-8 bg-zinc-900 border-zinc-700 p-8">
            <h3 className="text-2xl font-bold text-amber-400 mb-6 text-center">
              Controls
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-4 bg-zinc-800 p-4 rounded-lg">
                  <div className="bg-zinc-700 px-4 py-2 rounded font-mono text-amber-400 font-semibold">
                    WASD / ↑←↓→
                  </div>
                  <span className="text-zinc-300">Move Character</span>
                </div>
                
                <div className="flex items-center gap-4 bg-zinc-800 p-4 rounded-lg">
                  <div className="bg-zinc-700 px-4 py-2 rounded font-mono text-amber-400 font-semibold">
                    SPACE
                  </div>
                  <span className="text-zinc-300">Attack (Chain 3x for combo!)</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-4 bg-zinc-800 p-4 rounded-lg">
                  <div className="bg-zinc-700 px-4 py-2 rounded font-mono text-amber-400 font-semibold">
                    SHIFT
                  </div>
                  <span className="text-zinc-300">Dash (Invincible, costs stamina)</span>
                </div>
                
                <div className="flex items-center gap-4 bg-zinc-800 p-4 rounded-lg">
                  <div className="bg-zinc-700 px-4 py-2 rounded font-mono text-amber-400 font-semibold">
                    ESC
                  </div>
                  <span className="text-zinc-300">Pause Game</span>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-amber-950/30 border border-amber-700 rounded-lg p-6">
              <h4 className="font-semibold text-amber-400 mb-3">💡 Combat Tips:</h4>
              <ul className="space-y-2 text-zinc-300 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Master the 3-hit combo:</strong> Chain SPACE attacks quickly for 25 → 35 → 45 damage!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Build combo streaks:</strong> Keep hitting enemies to build your combo counter - 10x = double points!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Manage stamina:</strong> Each attack costs 15 stamina, dash costs 25 - plan your moves!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Dash through danger:</strong> You're invincible while dashing - use it to dodge attacks and projectiles</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Collect power-ups:</strong> Enemies drop health ❤️, stamina ⚡, and score ⭐ boosts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Boss waves:</strong> Every 5th wave spawns powerful golden bosses 👑 worth 500+ points</span>
                </li>
              </ul>
            </div>
          </Card>

          {/* Enemy Types Section */}
          <Card className="mt-8 bg-zinc-900 border-zinc-700 p-8">
            <h3 className="text-2xl font-bold text-amber-400 mb-6 text-center">
              Enemy Types
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-zinc-800 p-5 rounded-lg border-l-4 border-red-600">
                <div className="text-center mb-3">
                  <span className="text-4xl">⚔️</span>
                  <h4 className="font-bold text-red-400 mt-2">Red Samurai</h4>
                  <p className="text-xs text-zinc-500">100 points</p>
                </div>
                <ul className="space-y-1 text-sm text-zinc-300">
                  <li>• <strong>HP:</strong> 80</li>
                  <li>• <strong>Type:</strong> Melee</li>
                  <li>• <strong>Damage:</strong> 12</li>
                  <li>• <strong>AI:</strong> Aggressive chaser</li>
                </ul>
              </div>

              <div className="bg-zinc-800 p-5 rounded-lg border-l-4 border-purple-600">
                <div className="text-center mb-3">
                  <span className="text-4xl">🥷</span>
                  <h4 className="font-bold text-purple-400 mt-2">Purple Ninja</h4>
                  <p className="text-xs text-zinc-500">150 points</p>
                </div>
                <ul className="space-y-1 text-sm text-zinc-300">
                  <li>• <strong>HP:</strong> 50</li>
                  <li>• <strong>Type:</strong> Ranged</li>
                  <li>• <strong>Damage:</strong> 12</li>
                  <li>• <strong>AI:</strong> Kiting shuriken thrower</li>
                </ul>
              </div>

              <div className="bg-zinc-800 p-5 rounded-lg border-l-4 border-amber-600">
                <div className="text-center mb-3">
                  <span className="text-4xl">👑</span>
                  <h4 className="font-bold text-amber-400 mt-2">Boss</h4>
                  <p className="text-xs text-zinc-500">500 points</p>
                </div>
                <ul className="space-y-1 text-sm text-zinc-300">
                  <li>• <strong>HP:</strong> 300</li>
                  <li>• <strong>Type:</strong> Elite</li>
                  <li>• <strong>Damage:</strong> 25</li>
                  <li>• <strong>Spawns:</strong> Every 5th wave</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        <footer className="text-center mt-16 text-zinc-500 text-sm">
          <p>Built with Next.js • Canvas API • TypeScript</p>
          <p className="mt-2 text-amber-600">✨ New: Advanced Combat Update with Combos, Stamina & Boss Battles</p>
        </footer>
      </main>
    </div>
  );
}