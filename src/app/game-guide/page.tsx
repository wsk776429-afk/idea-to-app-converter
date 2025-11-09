import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function GameGuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/samurai-harashi">
          <Button variant="outline" className="mb-6 border-amber-600 text-amber-500">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Game
          </Button>
        </Link>

        <h1 className="text-5xl font-bold text-amber-500 mb-8 text-center">
          Samurai Harashi - Complete Guide
        </h1>

        {/* Quick Start */}
        <Card className="p-6 mb-6 bg-zinc-900 border-amber-600 border-2">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">🎮 Quick Start</h2>
          <p className="text-zinc-300 mb-4">
            <strong>Goal:</strong> Survive endless waves of enemies, master combo attacks, and achieve the highest score!
          </p>
          <div className="bg-zinc-800 p-4 rounded-lg">
            <p className="text-amber-400 font-semibold mb-2">New in this version:</p>
            <ul className="space-y-1 text-zinc-300">
              <li>⚡ 3-Hit Combo Attack System</li>
              <li>🎯 Combo Counter with Score Multipliers</li>
              <li>💪 Stamina Resource Management</li>
              <li>🎁 Collectible Power-ups</li>
              <li>👑 Epic Boss Waves (Every 5 Waves)</li>
              <li>💥 Screen Shake & Particle Effects</li>
              <li>🎨 Enhanced Visual Feedback</li>
            </ul>
          </div>
        </Card>

        {/* Controls */}
        <Card className="p-6 mb-6 bg-zinc-900 border-zinc-700">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">🎯 Controls</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-amber-400 font-semibold mb-3">Movement</h3>
              <div className="space-y-2 text-zinc-300">
                <p><kbd className="bg-zinc-700 px-2 py-1 rounded text-amber-400">W/↑</kbd> - Move Up</p>
                <p><kbd className="bg-zinc-700 px-2 py-1 rounded text-amber-400">A/←</kbd> - Move Left</p>
                <p><kbd className="bg-zinc-700 px-2 py-1 rounded text-amber-400">S/↓</kbd> - Move Down</p>
                <p><kbd className="bg-zinc-700 px-2 py-1 rounded text-amber-400">D/→</kbd> - Move Right</p>
              </div>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-amber-400 font-semibold mb-3">Combat</h3>
              <div className="space-y-2 text-zinc-300">
                <p><kbd className="bg-zinc-700 px-2 py-1 rounded text-amber-400">SPACE</kbd> - Attack (Chain 3x for combo!)</p>
                <p><kbd className="bg-zinc-700 px-2 py-1 rounded text-amber-400">SHIFT</kbd> - Dash (Invincible, costs stamina)</p>
                <p><kbd className="bg-zinc-700 px-2 py-1 rounded text-amber-400">ESC</kbd> - Pause Game</p>
              </div>
            </div>
          </div>
        </Card>

        {/* NEW: Combo System */}
        <Card className="p-6 mb-6 bg-zinc-900 border-amber-600 border-2">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">⚡ Combo Attack System</h2>
          <div className="space-y-4 text-zinc-300">
            <p className="text-lg">Chain up to <strong className="text-amber-400">3 attacks</strong> within a short window for devastating damage!</p>
            
            <div className="bg-zinc-800 p-4 rounded-lg space-y-3">
              <div>
                <p className="text-amber-400 font-bold">🥊 Attack 1: Quick Slash</p>
                <p className="text-sm">• Damage: 25</p>
                <p className="text-sm">• Stamina Cost: 15</p>
              </div>
              <div>
                <p className="text-amber-400 font-bold">🥊🥊 Attack 2: Double Strike</p>
                <p className="text-sm">• Damage: 35 (25 + 10 bonus)</p>
                <p className="text-sm">• Stamina Cost: 15</p>
              </div>
              <div>
                <p className="text-amber-400 font-bold">🥊🥊🥊 Attack 3: Heavy Finisher</p>
                <p className="text-sm">• Damage: 45 (25 + 20 bonus)</p>
                <p className="text-sm">• Stamina Cost: 15</p>
                <p className="text-sm">• Special: Different sound effect, longer sword trail</p>
              </div>
            </div>

            <div className="bg-amber-950/30 border border-amber-700 rounded-lg p-4">
              <p className="font-semibold text-amber-400 mb-2">💡 Combo Tips:</p>
              <ul className="space-y-1 text-sm">
                <li>• Combo window: ~0.67 seconds between attacks</li>
                <li>• Watch for the "COMBO 2" or "COMBO 3" indicator above your character</li>
                <li>• Third attack deals maximum damage - time it carefully!</li>
                <li>• Combo resets if you don't attack within the window</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* NEW: Combo Counter */}
        <Card className="p-6 mb-6 bg-zinc-900 border-zinc-700">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">🎯 Combo Counter & Score Multipliers</h2>
          <div className="space-y-4 text-zinc-300">
            <p>Every time you hit an enemy, your combo counter increases. The higher your combo, the more bonus score you earn!</p>
            
            <div className="bg-zinc-800 p-4 rounded-lg">
              <p className="text-amber-400 font-semibold mb-2">Score Formula:</p>
              <p className="text-sm font-mono">Final Score = Base Score + (Base Score × Combo × 0.2)</p>
              
              <div className="mt-3 space-y-1 text-sm">
                <p>• 1x Combo: No bonus</p>
                <p>• 5x Combo: +100% score (double points!)</p>
                <p>• 10x Combo: +200% score (triple points!)</p>
                <p>• 20x Combo: +400% score (5x points!)</p>
              </div>
            </div>

            <div className="bg-amber-950/30 border border-amber-700 rounded-lg p-4">
              <p className="font-semibold text-amber-400 mb-2">🔥 Maintaining Combos:</p>
              <ul className="space-y-1 text-sm">
                <li>• Combo resets after 3 seconds without hitting an enemy</li>
                <li>• Watch the combo counter fade-out indicator (top-left)</li>
                <li>• Keep attacking to maintain your streak!</li>
                <li>• Boss enemies give the highest combo rewards</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* NEW: Stamina System */}
        <Card className="p-6 mb-6 bg-zinc-900 border-zinc-700">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">💪 Stamina System</h2>
          <div className="space-y-4 text-zinc-300">
            <p>Manage your stamina wisely! Both attacks and dashes consume stamina.</p>
            
            <div className="bg-zinc-800 p-4 rounded-lg space-y-3">
              <div>
                <p className="text-blue-400 font-bold">Stamina Stats:</p>
                <p className="text-sm">• Maximum: 100</p>
                <p className="text-sm">• Regeneration: 0.3 per frame (~18/sec)</p>
                <p className="text-sm">• Full regeneration takes ~5.5 seconds</p>
              </div>
              
              <div>
                <p className="text-blue-400 font-bold">Stamina Costs:</p>
                <p className="text-sm">• Each Attack: 15 stamina</p>
                <p className="text-sm">• Dash: 25 stamina</p>
              </div>
            </div>

            <div className="bg-blue-950/30 border border-blue-700 rounded-lg p-4">
              <p className="font-semibold text-blue-400 mb-2">⚠️ Stamina Management Tips:</p>
              <ul className="space-y-1 text-sm">
                <li>• Can't attack if stamina &lt; 15 (orange indicator)</li>
                <li>• Can't dash if stamina &lt; 25 (orange indicator)</li>
                <li>• Stamina bar shown below health (blue bar)</li>
                <li>• Stamina only regenerates when NOT attacking or dashing</li>
                <li>• Save stamina for emergency dashes!</li>
                <li>• Collect stamina power-ups to instantly refill</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* NEW: Power-ups */}
        <Card className="p-6 mb-6 bg-zinc-900 border-zinc-700">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">🎁 Power-ups</h2>
          <div className="space-y-4 text-zinc-300">
            <p>Enemies have a 30% chance to drop power-ups when defeated. Collect them for instant benefits!</p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-zinc-800 p-4 rounded-lg text-center">
                <div className="text-4xl mb-2">❤️</div>
                <p className="text-green-400 font-bold mb-1">Health Pack</p>
                <p className="text-sm">Restores +30 HP</p>
                <p className="text-xs text-zinc-500 mt-2">(40% drop chance)</p>
              </div>
              
              <div className="bg-zinc-800 p-4 rounded-lg text-center">
                <div className="text-4xl mb-2">⚡</div>
                <p className="text-blue-400 font-bold mb-1">Stamina Boost</p>
                <p className="text-sm">Fully restores stamina</p>
                <p className="text-xs text-zinc-500 mt-2">(30% drop chance)</p>
              </div>
              
              <div className="bg-zinc-800 p-4 rounded-lg text-center">
                <div className="text-4xl mb-2">⭐</div>
                <p className="text-amber-400 font-bold mb-1">Score Bonus</p>
                <p className="text-sm">Instant +200 points</p>
                <p className="text-xs text-zinc-500 mt-2">(30% drop chance)</p>
              </div>
            </div>

            <div className="bg-green-950/30 border border-green-700 rounded-lg p-4">
              <p className="font-semibold text-green-400 mb-2">💡 Power-up Strategy:</p>
              <ul className="space-y-1 text-sm">
                <li>• Power-ups pulse to make them easier to spot</li>
                <li>• Collect health packs before they despawn</li>
                <li>• Save stamina boosts for intense combat moments</li>
                <li>• Score bonuses multiply with active combo counters!</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Enemy Types - UPDATED */}
        <Card className="p-6 mb-6 bg-zinc-900 border-zinc-700">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">👹 Enemy Types</h2>
          
          <div className="space-y-6">
            {/* Red Samurai */}
            <div className="bg-zinc-800 p-5 rounded-lg border-l-4 border-red-600">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-red-400 flex items-center gap-2">
                    ⚔️ Red Samurai (Melee)
                  </h3>
                  <p className="text-sm text-zinc-400">Aggressive close-range fighter</p>
                </div>
                <span className="bg-red-950 text-red-400 px-3 py-1 rounded text-sm font-bold">
                  100 pts
                </span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-zinc-400 font-semibold mb-1">Stats:</p>
                  <ul className="space-y-1 text-zinc-300">
                    <li>• Health: 80 HP</li>
                    <li>• Speed: 1.8</li>
                    <li>• Damage: 12 per hit</li>
                    <li>• Attack Range: 70-80 units</li>
                    <li>• Attack Cooldown: 50 frames (~0.8s)</li>
                  </ul>
                </div>
                
                <div>
                  <p className="text-zinc-400 font-semibold mb-1">AI Behavior:</p>
                  <ul className="space-y-1 text-zinc-300">
                    <li>• <strong>Chase:</strong> Pursues when 80-300 units away</li>
                    <li>• <strong>Attack:</strong> Melees when within 70 units</li>
                    <li>• <strong>Idle:</strong> Slows down beyond 300 units</li>
                    <li>• <strong>Stagger:</strong> Stunned for 15 frames when hit</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-3 p-3 bg-red-950/20 rounded">
                <p className="text-red-400 font-semibold text-sm">⚡ Strategy:</p>
                <p className="text-zinc-300 text-sm">Hit-and-run tactics work best. Attack during their cooldown, then dash away. They're slow but pack a punch!</p>
              </div>
            </div>

            {/* Purple Ninja */}
            <div className="bg-zinc-800 p-5 rounded-lg border-l-4 border-purple-600">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-purple-400 flex items-center gap-2">
                    🥷 Purple Ninja (Ranged)
                  </h3>
                  <p className="text-sm text-zinc-400">Evasive ranged attacker</p>
                </div>
                <span className="bg-purple-950 text-purple-400 px-3 py-1 rounded text-sm font-bold">
                  150 pts
                </span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-zinc-400 font-semibold mb-1">Stats:</p>
                  <ul className="space-y-1 text-zinc-300">
                    <li>• Health: 50 HP</li>
                    <li>• Speed: 2.5 (faster!)</li>
                    <li>• Shuriken Damage: 12 per hit</li>
                    <li>• Attack Range: 140-280 units</li>
                    <li>• Attack Cooldown: 80 frames (~1.3s)</li>
                  </ul>
                </div>
                
                <div>
                  <p className="text-zinc-400 font-semibold mb-1">AI Behavior:</p>
                  <ul className="space-y-1 text-zinc-300">
                    <li>• <strong>Chase:</strong> Approaches from 100-350 units</li>
                    <li>• <strong>Attack:</strong> Throws shurikens at 140-280 range</li>
                    <li>• <strong>Retreat:</strong> Backs away if you get &lt;100 units</li>
                    <li>• <strong>Idle:</strong> Stops beyond 350 units</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-3 p-3 bg-purple-950/20 rounded">
                <p className="text-purple-400 font-semibold text-sm">⚡ Strategy:</p>
                <p className="text-zinc-300 text-sm">Close the gap quickly! Ninjas kite and retreat. Use dash to dodge shurikens and get in melee range. They have low HP.</p>
              </div>
            </div>

            {/* Boss */}
            <div className="bg-zinc-800 p-5 rounded-lg border-l-4 border-amber-600">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-amber-400 flex items-center gap-2">
                    👑 Boss (Elite Samurai)
                  </h3>
                  <p className="text-sm text-zinc-400">Appears every 5th wave</p>
                </div>
                <span className="bg-amber-950 text-amber-400 px-3 py-1 rounded text-sm font-bold">
                  500 pts
                </span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-zinc-400 font-semibold mb-1">Stats:</p>
                  <ul className="space-y-1 text-zinc-300">
                    <li>• Health: 300 HP (3-4x normal!)</li>
                    <li>• Speed: 1.0 (slower but tanky)</li>
                    <li>• Damage: 25 per hit (2x damage!)</li>
                    <li>• Size: 60x80 (larger hitbox)</li>
                    <li>• Attack Range: 80-90 units</li>
                    <li>• Attack Cooldown: 45 frames</li>
                  </ul>
                </div>
                
                <div>
                  <p className="text-zinc-400 font-semibold mb-1">Special Features:</p>
                  <ul className="space-y-1 text-zinc-300">
                    <li>• Golden armor with crown indicator 👑</li>
                    <li>• Causes massive camera shake (10)</li>
                    <li>• Golden health bar</li>
                    <li>• Spawns 1-2 bosses per boss wave</li>
                    <li>• More aggressive AI</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-3 p-3 bg-amber-950/20 rounded">
                <p className="text-amber-400 font-semibold text-sm">⚡ Boss Strategy:</p>
                <p className="text-zinc-300 text-sm">
                  Use your entire combo chain (3 hits)! Bosses have massive HP. Dash often to avoid their devastating attacks. 
                  Build high combos on bosses for maximum score multipliers. Clear adds first, then focus the boss.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Wave System - UPDATED */}
        <Card className="p-6 mb-6 bg-zinc-900 border-zinc-700">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">🌊 Wave System</h2>
          <div className="space-y-4 text-zinc-300">
            <p>Waves spawn progressively more enemies as you advance. Every 5th wave is a boss wave!</p>
            
            <div className="bg-zinc-800 p-4 rounded-lg space-y-3">
              <div>
                <p className="text-amber-400 font-bold">📊 Wave Scaling:</p>
                <p className="text-sm">• <strong>Normal Waves (1-4, 6-9, 11-14, etc.):</strong></p>
                <p className="text-sm ml-4">Enemy Count = 4 + (Wave × 2)</p>
                <p className="text-sm ml-4">60% Red Samurai, 40% Purple Ninjas</p>
                
                <p className="text-sm mt-2">• <strong>Boss Waves (5, 10, 15, 20, etc.):</strong></p>
                <p className="text-sm ml-4">Boss Count = 1 + floor(Wave / 5)</p>
                <p className="text-sm ml-4">Wave 5: 1 boss, Wave 10: 2 bosses, Wave 15: 3 bosses!</p>
              </div>
              
              <div>
                <p className="text-amber-400 font-bold">⏱️ Wave Timing:</p>
                <p className="text-sm">• Normal enemies spawn 0.8s apart</p>
                <p className="text-sm">• Ninjas spawn 1s apart</p>
                <p className="text-sm">• Bosses spawn 2s apart</p>
                <p className="text-sm">• Next wave starts 1.5s after clearing current wave</p>
              </div>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <p className="text-amber-400 font-bold mb-2">Example Wave Progression:</p>
              <div className="space-y-1 text-sm font-mono">
                <p>Wave 1: 6 enemies (4 samurai, 2 ninja)</p>
                <p>Wave 2: 8 enemies (5 samurai, 3 ninja)</p>
                <p>Wave 3: 10 enemies (6 samurai, 4 ninja)</p>
                <p>Wave 4: 12 enemies (7 samurai, 5 ninja)</p>
                <p className="text-amber-400 font-bold">Wave 5: 1 BOSS 👑</p>
                <p>Wave 6: 16 enemies (10 samurai, 6 ninja)</p>
                <p>...</p>
                <p className="text-amber-400 font-bold">Wave 10: 2 BOSSES 👑👑</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Advanced Strategies - UPDATED */}
        <Card className="p-6 mb-6 bg-zinc-900 border-green-700 border-2">
          <h2 className="text-3xl font-bold text-green-400 mb-4">🎓 Advanced Strategies</h2>
          
          <div className="space-y-4">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-bold text-green-400 mb-2">1. Master the Combo System</h3>
              <ul className="space-y-2 text-zinc-300 text-sm">
                <li>• <strong>Always go for 3-hit combos</strong> on tanky enemies (bosses, samurai)</li>
                <li>• <strong>Quick single hits</strong> on ninjas to conserve stamina</li>
                <li>• <strong>Combo window timing:</strong> Practice the rhythm - attack, brief pause, attack, brief pause, finisher</li>
                <li>• <strong>Visual cue:</strong> Watch for the "COMBO 2" and "COMBO 3" indicators above your character</li>
                <li>• <strong>Audio cue:</strong> Third hit has a different, heavier sound</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-bold text-green-400 mb-2">2. Stamina Management</h3>
              <ul className="space-y-2 text-zinc-300 text-sm">
                <li>• <strong>Emergency reserve:</strong> Always keep 25+ stamina for emergency dashes</li>
                <li>• <strong>Regeneration timing:</strong> Kite enemies while stamina regens (~5 seconds for full)</li>
                <li>• <strong>Attack efficiency:</strong> Full 3-hit combo costs 45 stamina (nearly half your bar!)</li>
                <li>• <strong>Dash sparingly:</strong> Only dash when surrounded or dodging projectiles</li>
                <li>• <strong>Power-up priority:</strong> Grab stamina power-ups during intense fights</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-bold text-green-400 mb-2">3. Combo Counter Mastery</h3>
              <ul className="space-y-2 text-zinc-300 text-sm">
                <li>• <strong>Never stop hitting:</strong> Keep your combo alive by constantly engaging enemies</li>
                <li>• <strong>3-second rule:</strong> You have 3 seconds between hits to maintain combo</li>
                <li>• <strong>Target switching:</strong> Quickly switch targets when one is about to die</li>
                <li>• <strong>High-value targets:</strong> Build combos on weak ninjas, cash in on bosses</li>
                <li>• <strong>Score optimization:</strong> A 10x combo doubles your points - worth the risk!</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-bold text-green-400 mb-2">4. Enemy Prioritization</h3>
              <ul className="space-y-2 text-zinc-300 text-sm">
                <li>• <strong>Ninjas first:</strong> Kill ranged attackers to reduce incoming damage</li>
                <li>• <strong>Kite samurai:</strong> They're slow - use movement to avoid them while clearing ninjas</li>
                <li>• <strong>Boss isolation:</strong> Clear all adds before committing to boss fight</li>
                <li>• <strong>Stagger abuse:</strong> Enemies are stunned for 15 frames when hit - chain attacks!</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-bold text-green-400 mb-2">5. Positioning & Movement</h3>
              <ul className="space-y-2 text-zinc-300 text-sm">
                <li>• <strong>Circular kiting:</strong> Move in circles around the arena to bunch up enemies</li>
                <li>• <strong>Corner avoidance:</strong> Never fight in corners - you'll get surrounded</li>
                <li>• <strong>Spacing control:</strong> Keep 100-150 units from samurai, 200+ from ninjas</li>
                <li>• <strong>Diagonal movement:</strong> Move diagonally to dodge both melee and projectiles</li>
                <li>• <strong>Dash direction:</strong> Dash perpendicular to projectiles, not away from them</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-bold text-green-400 mb-2">6. Boss Wave Tactics</h3>
              <ul className="space-y-2 text-zinc-300 text-sm">
                <li>• <strong>Pre-fight prep:</strong> Enter boss wave with full HP and stamina</li>
                <li>• <strong>Combo chain focus:</strong> Always use full 3-hit combos on bosses (45 damage vs 25)</li>
                <li>• <strong>Camera shake warning:</strong> Boss attacks cause massive shake - dodge immediately!</li>
                <li>• <strong>Health threshold:</strong> Collect health power-ups when boss is at 50% HP</li>
                <li>• <strong>Multiple bosses:</strong> Focus one at a time, kite the others</li>
                <li>• <strong>Score jackpot:</strong> Bosses with 10x+ combo = 1500+ points each!</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-bold text-green-400 mb-2">7. Power-up Optimization</h3>
              <ul className="space-y-2 text-zinc-300 text-sm">
                <li>• <strong>Health timing:</strong> Don't collect health packs at full HP - save for emergencies</li>
                <li>• <strong>Stamina timing:</strong> Use during boss fights when you need sustained DPS</li>
                <li>• <strong>Score multiplication:</strong> Collect score power-ups when combo is 5x+ for maximum value</li>
                <li>• <strong>30% drop rate:</strong> Focus on killing enemies to generate more drops</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* UI Guide */}
        <Card className="p-6 mb-6 bg-zinc-900 border-zinc-700">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">📊 HUD Guide</h2>
          <div className="space-y-4 text-zinc-300">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="font-bold text-amber-400 mb-2">Top Left:</h3>
              <ul className="space-y-1 text-sm">
                <li>• <strong className="text-green-400">Health Bar:</strong> Your current HP (Green: 50+, Yellow: 25-50, Red: &lt;25)</li>
                <li>• <strong className="text-blue-400">Stamina Bar:</strong> Blue bar below health, regenerates when not attacking</li>
                <li>• <strong>Score:</strong> Current score with combo bonuses</li>
                <li>• <strong>Wave:</strong> Current wave number</li>
                <li>• <strong className="text-amber-400">Combo Counter:</strong> Shows "Xx COMBO!" in gold when active (2x or higher)</li>
                <li>• <strong>Enemies Remaining:</strong> Shows "Enemies: X/Y" or "👑 BOSS: X/Y" for boss waves</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="font-bold text-amber-400 mb-2">Top Right:</h3>
              <ul className="space-y-1 text-sm">
                <li>• <strong className="text-green-400">Attack Cooldown:</strong> Green when ready, red when on cooldown, orange when low stamina (&lt;15)</li>
                <li>• <strong className="text-blue-400">Dash Cooldown:</strong> Green when ready, red when on cooldown, orange when low stamina (&lt;25)</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="font-bold text-amber-400 mb-2">Above Player:</h3>
              <ul className="space-y-1 text-sm">
                <li>• <strong className="text-blue-400">"INVINCIBLE":</strong> Shown during dash - you can't take damage!</li>
                <li>• <strong className="text-amber-400">"COMBO 2" / "COMBO 3":</strong> Indicates your attack combo number</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="font-bold text-amber-400 mb-2">Enemy Indicators:</h3>
              <ul className="space-y-1 text-sm">
                <li>• <strong>⚔️</strong> Red samurai (melee)</li>
                <li>• <strong>🥷</strong> Purple ninja (ranged)</li>
                <li>• <strong>👑</strong> Golden boss</li>
                <li>• <strong>Red glow:</strong> Enemy is in attack state</li>
                <li>• <strong>Health bar:</strong> Green for normal enemies, golden for bosses</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Scoring System - UPDATED */}
        <Card className="p-6 mb-6 bg-zinc-900 border-zinc-700">
          <h2 className="text-3xl font-bold text-amber-400 mb-4">🏆 Scoring System</h2>
          <div className="space-y-4 text-zinc-300">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <p className="text-amber-400 font-semibold mb-2">Base Points:</p>
              <ul className="space-y-1 text-sm">
                <li>• Red Samurai: <strong className="text-amber-400">100 points</strong></li>
                <li>• Purple Ninja: <strong className="text-amber-400">150 points</strong></li>
                <li>• Boss: <strong className="text-amber-400">500 points</strong></li>
                <li>• Score Power-up: <strong className="text-amber-400">+200 points</strong></li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <p className="text-amber-400 font-semibold mb-2">Combo Multiplier Bonus:</p>
              <p className="text-sm mb-2">Bonus = Base Score × Combo Count × 0.2</p>
              <div className="space-y-1 text-sm">
                <p><strong>Examples:</strong></p>
                <p>• Samurai at 1x combo: 100 + (100 × 1 × 0.2) = <strong>120 points</strong></p>
                <p>• Samurai at 5x combo: 100 + (100 × 5 × 0.2) = <strong>200 points</strong></p>
                <p>• Samurai at 10x combo: 100 + (100 × 10 × 0.2) = <strong>300 points</strong></p>
                <p>• Boss at 10x combo: 500 + (500 × 10 × 0.2) = <strong>1,500 points</strong></p>
                <p>• Boss at 20x combo: 500 + (500 × 20 × 0.2) = <strong>2,500 points</strong></p>
              </div>
            </div>

            <div className="bg-amber-950/30 border border-amber-700 rounded-lg p-4">
              <p className="font-semibold text-amber-400 mb-2">💰 High Score Tips:</p>
              <ul className="space-y-1 text-sm">
                <li>• Maintain high combos throughout waves for maximum score</li>
                <li>• Focus on building 10x+ combos before killing bosses</li>
                <li>• Never let your combo counter expire!</li>
                <li>• Score power-ups (200 pts) benefit from combo multipliers too!</li>
                <li>• Boss waves are score goldmines - survive to Wave 10+ for massive points</li>
                <li>• A perfect 20x combo on Wave 10 bosses can earn 5000+ points per boss!</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Pro Tips */}
        <Card className="p-6 bg-zinc-900 border-green-700 border-2">
          <h2 className="text-3xl font-bold text-green-400 mb-4">💎 Pro Tips</h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-zinc-300">
            <div className="bg-zinc-800 p-4 rounded-lg">
              <p className="text-green-400 font-bold mb-2">🎯 Combat</p>
              <ul className="space-y-1">
                <li>• Master the 3-hit combo rhythm for maximum DPS</li>
                <li>• Stagger system gives you 0.25s free damage window</li>
                <li>• Longer sword = combo visual indicator</li>
                <li>• Dash through projectiles, not away from them</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <p className="text-green-400 font-bold mb-2">⚡ Resource Management</p>
              <ul className="space-y-1">
                <li>• Full combo (3 hits) = 45 stamina = nearly half your bar!</li>
                <li>• Stamina regen takes 5.5 seconds - plan accordingly</li>
                <li>• Always keep 25 stamina reserve for emergency dash</li>
                <li>• Power-up drops are random - don't rely on them</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <p className="text-green-400 font-bold mb-2">🎮 Movement</p>
              <ul className="space-y-1">
                <li>• Circular kiting prevents getting surrounded</li>
                <li>• Diagonal movement normalized - same speed as cardinal</li>
                <li>• Arena is 800×600 - use the space!</li>
                <li>• Keep moving during stamina regen</li>
              </ul>
            </div>

            <div className="bg-zinc-800 p-4 rounded-lg">
              <p className="text-green-400 font-bold mb-2">🏆 Scoring</p>
              <ul className="space-y-1">
                <li>• 10x combo = 2x score multiplier</li>
                <li>• 20x combo = 4x score multiplier</li>
                <li>• Boss with 20x combo = 2500 points each</li>
                <li>• Combo counter resets after 3 seconds</li>
              </ul>
            </div>
          </div>
        </Card>

        <div className="mt-8 text-center">
          <Link href="/samurai-harashi">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-4">
              Ready to Play! ⚔️
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}