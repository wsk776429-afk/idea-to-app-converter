"use client"

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { BookOpen, Home } from 'lucide-react'

interface Vector2D {
  x: number
  y: number
}

interface Entity {
  pos: Vector2D
  vel: Vector2D
  width: number
  height: number
  health: number
  maxHealth: number
  speed: number
}

interface Player extends Entity {
  attacking: boolean
  attackCooldown: number
  attackCombo: number
  dashCooldown: number
  dashing: boolean
  facingRight: boolean
  stamina: number
  maxStamina: number
  staminaRegen: number
  comboTimer: number
  invincible: boolean
}

interface Enemy extends Entity {
  type: 'samurai' | 'ninja' | 'boss'
  attackCooldown: number
  facingRight: boolean
  aiState: 'idle' | 'chase' | 'attack' | 'retreat'
  staggered: boolean
  staggerTimer: number
}

interface Projectile {
  pos: Vector2D
  vel: Vector2D
  width: number
  height: number
  damage: number
}

interface Particle {
  pos: Vector2D
  vel: Vector2D
  life: number
  maxLife: number
  color: string
  size: number
}

interface PowerUp {
  pos: Vector2D
  type: 'health' | 'stamina' | 'score'
  width: number
  height: number
  collected: boolean
}

export default function SamuraiHarashiGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'paused' | 'gameover'>('menu')
  const [score, setScore] = useState(0)
  const [wave, setWave] = useState(1)
  const [highScore, setHighScore] = useState(0)
  const [muted, setMuted] = useState(false)
  const [showTutorial, setShowTutorial] = useState(true)
  const [comboCount, setComboCount] = useState(0)
  const [scoreMultiplier, setScoreMultiplier] = useState(1)
  
  const gameRef = useRef<{
    player: Player
    enemies: Enemy[]
    projectiles: Projectile[]
    particles: Particle[]
    powerups: PowerUp[]
    keys: { [key: string]: boolean }
    waveTimer: number
    waveActive: boolean
    enemiesThisWave: number
    enemiesKilled: number
    cameraShake: number
    comboCounter: number
    comboResetTimer: number
    lastHitTime: number
  }>({
    player: {
      pos: { x: 400, y: 300 },
      vel: { x: 0, y: 0 },
      width: 40,
      height: 50,
      health: 150,
      maxHealth: 150,
      speed: 4,
      attacking: false,
      attackCooldown: 0,
      attackCombo: 0,
      dashCooldown: 0,
      dashing: false,
      facingRight: true,
      stamina: 100,
      maxStamina: 100,
      staminaRegen: 0.3,
      comboTimer: 0,
      invincible: false
    },
    enemies: [],
    projectiles: [],
    particles: [],
    powerups: [],
    keys: {},
    waveTimer: 0,
    waveActive: false,
    enemiesThisWave: 0,
    enemiesKilled: 0,
    cameraShake: 0,
    comboCounter: 0,
    comboResetTimer: 0,
    lastHitTime: 0
  })

  // Sound effect functions
  const playSound = (frequency: number, duration: number, type: OscillatorType = 'sine') => {
    if (muted) return
    try {
      const audioContext = new AudioContext()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.value = frequency
      oscillator.type = type
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)
      
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + duration)
    } catch (e) {
      // Silently fail if audio context fails
    }
  }

  const playSwordSlash = () => playSound(800, 0.1, 'sawtooth')
  const playHeavySlash = () => playSound(600, 0.15, 'sawtooth')
  const playDash = () => playSound(600, 0.15, 'square')
  const playHit = () => playSound(200, 0.2, 'sawtooth')
  const playEnemyDeath = () => playSound(150, 0.3, 'triangle')
  const playShuriken = () => playSound(1000, 0.1, 'sine')
  const playPowerup = () => playSound(1200, 0.2, 'sine')
  const playCombo = () => playSound(1400, 0.1, 'triangle')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const game = gameRef.current

    // Create particles
    const createParticles = (x: number, y: number, color: string, count: number = 8) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count
        game.particles.push({
          pos: { x, y },
          vel: { x: Math.cos(angle) * 3, y: Math.sin(angle) * 3 },
          life: 30,
          maxLife: 30,
          color,
          size: 4
        })
      }
    }

    // Create slash trail
    const createSlashTrail = (x: number, y: number, facingRight: boolean) => {
      for (let i = 0; i < 5; i++) {
        game.particles.push({
          pos: { x: x + (facingRight ? i * 8 : -i * 8), y: y + Math.random() * 10 - 5 },
          vel: { x: (facingRight ? 2 : -2), y: Math.random() * 2 - 1 },
          life: 15,
          maxLife: 15,
          color: '#e5e7eb',
          size: 3
        })
      }
    }

    // Spawn powerup
    const spawnPowerup = (x: number, y: number, type: 'health' | 'stamina' | 'score') => {
      game.powerups.push({
        pos: { x, y },
        type,
        width: 20,
        height: 20,
        collected: false
      })
    }

    // Collision detection
    const checkCollision = (a: Entity | Projectile | PowerUp, b: Entity | Projectile | PowerUp): boolean => {
      return (
        a.pos.x < b.pos.x + b.width &&
        a.pos.x + a.width > b.pos.x &&
        a.pos.y < b.pos.y + b.height &&
        a.pos.y + a.height > b.pos.y
      )
    }

    // Spawn enemy
    const spawnEnemy = (type: 'samurai' | 'ninja' | 'boss', forced = false) => {
      const side = Math.random() > 0.5
      const isBoss = type === 'boss'
      
      const enemy: Enemy = {
        pos: {
          x: side ? -50 : canvas.width + 50,
          y: Math.random() * (canvas.height - 150) + 50
        },
        vel: { x: 0, y: 0 },
        width: isBoss ? 60 : 40,
        height: isBoss ? 80 : 50,
        health: isBoss ? 300 : (type === 'samurai' ? 80 : 50),
        maxHealth: isBoss ? 300 : (type === 'samurai' ? 80 : 50),
        speed: isBoss ? 1 : (type === 'samurai' ? 1.8 : 2.5),
        type,
        attackCooldown: 0,
        facingRight: !side,
        aiState: 'chase',
        staggered: false,
        staggerTimer: 0
      }
      game.enemies.push(enemy)
    }

    // Start wave
    const startWave = (waveNum: number) => {
      game.waveActive = true
      const isBossWave = waveNum % 5 === 0
      
      if (isBossWave) {
        game.enemiesThisWave = 1 + Math.floor(waveNum / 5)
        for (let i = 0; i < game.enemiesThisWave; i++) {
          setTimeout(() => spawnEnemy('boss', true), i * 2000)
        }
      } else {
        game.enemiesThisWave = 4 + waveNum * 2
        const samuraiCount = Math.floor(game.enemiesThisWave * 0.6)
        const ninjaCount = game.enemiesThisWave - samuraiCount
        
        for (let i = 0; i < samuraiCount; i++) {
          setTimeout(() => spawnEnemy('samurai'), i * 800)
        }
        for (let i = 0; i < ninjaCount; i++) {
          setTimeout(() => spawnEnemy('ninja'), (samuraiCount * 800) + (i * 1000))
        }
      }
      
      game.enemiesKilled = 0
    }

    // Update player
    const updatePlayer = () => {
      const player = game.player

      // Regenerate stamina
      if (player.stamina < player.maxStamina && !player.attacking && !player.dashing) {
        player.stamina = Math.min(player.maxStamina, player.stamina + player.staminaRegen)
      }

      // Update combo timer
      if (player.comboTimer > 0) {
        player.comboTimer--
        if (player.comboTimer === 0) {
          player.attackCombo = 0
        }
      }

      // Movement
      if (!player.dashing && !player.attacking) {
        player.vel.x = 0
        player.vel.y = 0

        if (game.keys['ArrowLeft'] || game.keys['a']) {
          player.vel.x = -player.speed
          player.facingRight = false
        }
        if (game.keys['ArrowRight'] || game.keys['d']) {
          player.vel.x = player.speed
          player.facingRight = true
        }
        if (game.keys['ArrowUp'] || game.keys['w']) player.vel.y = -player.speed
        if (game.keys['ArrowDown'] || game.keys['s']) player.vel.y = player.speed

        // Normalize diagonal movement
        if (player.vel.x !== 0 && player.vel.y !== 0) {
          player.vel.x *= 0.707
          player.vel.y *= 0.707
        }
      }

      // Apply velocity
      player.pos.x += player.vel.x
      player.pos.y += player.vel.y

      // Boundary check
      player.pos.x = Math.max(0, Math.min(canvas.width - player.width, player.pos.x))
      player.pos.y = Math.max(0, Math.min(canvas.height - player.height, player.pos.y))

      // Update cooldowns
      if (player.attackCooldown > 0) player.attackCooldown--
      if (player.dashCooldown > 0) player.dashCooldown--
      
      if (player.dashing) {
        player.dashCooldown--
        player.invincible = true
        if (player.dashCooldown <= 0) {
          player.dashing = false
          player.invincible = false
          player.vel.x *= 0.1
          player.vel.y *= 0.1
        }
      }

      if (player.attacking && player.attackCooldown <= 0) {
        player.attacking = false
      }
    }

    // Update enemies with improved AI
    const updateEnemies = () => {
      const player = game.player

      game.enemies.forEach((enemy, idx) => {
        // Update stagger
        if (enemy.staggered) {
          enemy.staggerTimer--
          if (enemy.staggerTimer <= 0) {
            enemy.staggered = false
          }
          return
        }

        const dx = player.pos.x - enemy.pos.x
        const dy = player.pos.y - enemy.pos.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        enemy.facingRight = dx > 0

        if (enemy.type === 'boss') {
          // Boss AI - more aggressive
          if (distance < 80) {
            enemy.aiState = 'attack'
            if (enemy.attackCooldown <= 0) {
              enemy.attackCooldown = 45
              if (distance < 90 && !player.invincible) {
                player.health -= 25
                playHit()
                game.cameraShake = 10
                if (player.health <= 0) {
                  setGameState('gameover')
                }
              }
            }
          } else {
            enemy.aiState = 'chase'
            enemy.vel.x = (dx / distance) * enemy.speed
            enemy.vel.y = (dy / distance) * enemy.speed
          }
        } else if (enemy.type === 'samurai') {
          if (distance < 70) {
            enemy.aiState = 'attack'
            if (enemy.attackCooldown <= 0) {
              enemy.attackCooldown = 50
              if (distance < 80 && !player.invincible) {
                player.health -= 12
                playHit()
                game.cameraShake = 5
                if (player.health <= 0) {
                  setGameState('gameover')
                }
              }
            }
          } else if (distance > 300) {
            enemy.aiState = 'idle'
            enemy.vel.x *= 0.9
            enemy.vel.y *= 0.9
          } else {
            enemy.aiState = 'chase'
            enemy.vel.x = (dx / distance) * enemy.speed
            enemy.vel.y = (dy / distance) * enemy.speed
          }
        } else if (enemy.type === 'ninja') {
          if (distance < 280 && distance > 140) {
            enemy.aiState = 'attack'
            enemy.vel.x = 0
            enemy.vel.y = 0
            
            if (enemy.attackCooldown <= 0) {
              enemy.attackCooldown = 80
              const angle = Math.atan2(dy, dx)
              game.projectiles.push({
                pos: { x: enemy.pos.x + enemy.width / 2, y: enemy.pos.y + enemy.height / 2 },
                vel: { x: Math.cos(angle) * 6, y: Math.sin(angle) * 6 },
                width: 10,
                height: 10,
                damage: 12
              })
              playShuriken()
            }
          } else if (distance < 100) {
            enemy.aiState = 'retreat'
            enemy.vel.x = -(dx / distance) * enemy.speed * 1.3
            enemy.vel.y = -(dy / distance) * enemy.speed * 1.3
          } else if (distance > 350) {
            enemy.aiState = 'idle'
            enemy.vel.x *= 0.95
            enemy.vel.y *= 0.95
          } else {
            enemy.aiState = 'chase'
            enemy.vel.x = (dx / distance) * enemy.speed
            enemy.vel.y = (dy / distance) * enemy.speed
          }
        }

        enemy.pos.x += enemy.vel.x
        enemy.pos.y += enemy.vel.y

        enemy.pos.x = Math.max(0, Math.min(canvas.width - enemy.width, enemy.pos.x))
        enemy.pos.y = Math.max(0, Math.min(canvas.height - enemy.height, enemy.pos.y))

        if (enemy.attackCooldown > 0) enemy.attackCooldown--

        // Check if hit by player attack
        if (player.attacking && checkCollision(player, enemy)) {
          const comboDamage = 25 + (player.attackCombo * 10)
          enemy.health -= comboDamage
          enemy.staggered = true
          enemy.staggerTimer = 15
          
          playHit()
          createSlashTrail(enemy.pos.x + enemy.width / 2, enemy.pos.y + enemy.height / 2, player.facingRight)
          game.cameraShake = 3 + player.attackCombo * 2
          
          // Combo system
          game.comboCounter++
          setComboCount(game.comboCounter)
          game.comboResetTimer = 180
          
          if (game.comboCounter > 1) {
            playCombo()
          }
          
          if (enemy.health <= 0) {
            game.enemies.splice(idx, 1)
            game.enemiesKilled++
            
            const baseScore = enemy.type === 'boss' ? 500 : (enemy.type === 'samurai' ? 100 : 150)
            const comboBonus = Math.floor(baseScore * (game.comboCounter * 0.2))
            setScore(s => s + baseScore + comboBonus)
            
            createParticles(enemy.pos.x + enemy.width / 2, enemy.pos.y + enemy.height / 2, 
              enemy.type === 'boss' ? '#fbbf24' : (enemy.type === 'samurai' ? '#dc2626' : '#7c3aed'), 12)
            playEnemyDeath()
            game.cameraShake = enemy.type === 'boss' ? 15 : 8
            
            // Spawn powerup chance
            if (Math.random() < 0.3) {
              const powerupType = Math.random() < 0.4 ? 'health' : (Math.random() < 0.5 ? 'stamina' : 'score')
              spawnPowerup(enemy.pos.x + enemy.width / 2, enemy.pos.y + enemy.height / 2, powerupType)
            }
          }
        }
      })
    }

    // Update projectiles
    const updateProjectiles = () => {
      game.projectiles.forEach((proj, idx) => {
        proj.pos.x += proj.vel.x
        proj.pos.y += proj.vel.y

        if (proj.pos.x < -50 || proj.pos.x > canvas.width + 50 ||
            proj.pos.y < -50 || proj.pos.y > canvas.height + 50) {
          game.projectiles.splice(idx, 1)
          return
        }

        if (checkCollision(proj, game.player) && !game.player.invincible) {
          game.player.health -= proj.damage
          playHit()
          game.projectiles.splice(idx, 1)
          game.cameraShake = 5
          if (game.player.health <= 0) {
            setGameState('gameover')
          }
        }
      })
    }

    // Update particles
    const updateParticles = () => {
      game.particles.forEach((particle, idx) => {
        particle.pos.x += particle.vel.x
        particle.pos.y += particle.vel.y
        particle.vel.x *= 0.95
        particle.vel.y *= 0.95
        particle.life--
        
        if (particle.life <= 0) {
          game.particles.splice(idx, 1)
        }
      })
    }

    // Update powerups
    const updatePowerups = () => {
      game.powerups.forEach((powerup, idx) => {
        if (checkCollision(powerup, game.player) && !powerup.collected) {
          powerup.collected = true
          
          switch (powerup.type) {
            case 'health':
              game.player.health = Math.min(game.player.maxHealth, game.player.health + 30)
              break
            case 'stamina':
              game.player.stamina = game.player.maxStamina
              break
            case 'score':
              setScore(s => s + 200)
              break
          }
          
          playPowerup()
          createParticles(powerup.pos.x, powerup.pos.y, '#22c55e', 6)
          game.powerups.splice(idx, 1)
        }
      })
    }

    // Update combo reset timer
    const updateComboTimer = () => {
      if (game.comboResetTimer > 0) {
        game.comboResetTimer--
        if (game.comboResetTimer === 0) {
          game.comboCounter = 0
          setComboCount(0)
        }
      }
    }

    // Draw everything
    const draw = () => {
      // Apply camera shake
      let shakeX = 0
      let shakeY = 0
      if (game.cameraShake > 0) {
        shakeX = (Math.random() - 0.5) * game.cameraShake
        shakeY = (Math.random() - 0.5) * game.cameraShake
        game.cameraShake *= 0.9
        if (game.cameraShake < 0.5) game.cameraShake = 0
      }

      ctx.save()
      ctx.translate(shakeX, shakeY)

      // Background
      ctx.fillStyle = '#1a1410'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      // Draw floor
      ctx.fillStyle = '#2a1f1a'
      ctx.fillRect(0, canvas.height - 20, canvas.width, 20)

      // Draw particles
      game.particles.forEach(particle => {
        const alpha = particle.life / particle.maxLife
        ctx.fillStyle = particle.color
        ctx.globalAlpha = alpha
        ctx.fillRect(particle.pos.x, particle.pos.y, particle.size, particle.size)
      })
      ctx.globalAlpha = 1

      // Draw powerups
      game.powerups.forEach(powerup => {
        const pulse = Math.sin(Date.now() / 200) * 3
        ctx.fillStyle = powerup.type === 'health' ? '#22c55e' : (powerup.type === 'stamina' ? '#3b82f6' : '#fbbf24')
        ctx.fillRect(powerup.pos.x - pulse, powerup.pos.y - pulse, powerup.width + pulse * 2, powerup.height + pulse * 2)
        
        ctx.fillStyle = '#fff'
        ctx.font = 'bold 14px monospace'
        ctx.fillText(
          powerup.type === 'health' ? '❤️' : (powerup.type === 'stamina' ? '⚡' : '⭐'),
          powerup.pos.x + 2, powerup.pos.y + 15
        )
      })

      // Draw player
      const player = game.player
      ctx.save()
      if (!player.facingRight) {
        ctx.translate(player.pos.x + player.width, player.pos.y)
        ctx.scale(-1, 1)
      } else {
        ctx.translate(player.pos.x, player.pos.y)
      }
      
      // Player body with attack glow
      if (player.attacking) {
        ctx.shadowBlur = 15
        ctx.shadowColor = '#fbbf24'
      }
      ctx.fillStyle = player.dashing ? '#6366f1' : (player.attacking ? '#fbbf24' : '#3b82f6')
      ctx.fillRect(0, 10, player.width, player.height - 10)
      ctx.shadowBlur = 0
      
      // Player head
      ctx.fillStyle = '#fbbf24'
      ctx.fillRect(8, 0, 24, 15)
      
      // Player sword with combo indicator
      if (player.attacking) {
        const comboLength = 20 + (player.attackCombo * 8)
        ctx.fillStyle = player.attackCombo > 0 ? '#fbbf24' : '#e5e7eb'
        ctx.fillRect(player.facingRight ? 35 : -25, 20, comboLength, 4)
        
        // Attack glow
        ctx.globalAlpha = 0.5
        ctx.fillRect(player.facingRight ? 35 : -25, 18, comboLength, 8)
        ctx.globalAlpha = 1
      } else {
        ctx.fillStyle = '#9ca3af'
        ctx.fillRect(player.facingRight ? 30 : -10, 15, 10, 25)
      }
      
      ctx.restore()

      // Draw enemies
      game.enemies.forEach(enemy => {
        ctx.save()
        if (!enemy.facingRight) {
          ctx.translate(enemy.pos.x + enemy.width, enemy.pos.y)
          ctx.scale(-1, 1)
        } else {
          ctx.translate(enemy.pos.x, enemy.pos.y)
        }
        
        // Enemy body with stagger effect
        const bodyOffset = enemy.staggered ? Math.sin(Date.now() / 50) * 3 : 0
        
        if (enemy.type === 'boss') {
          ctx.fillStyle = '#fbbf24'
          ctx.fillRect(bodyOffset, 20, enemy.width, enemy.height - 20)
          ctx.fillStyle = '#f97316'
          ctx.fillRect(10 + bodyOffset, 10, enemy.width - 20, 20)
          
          // Boss crown
          ctx.fillStyle = '#fbbf24'
          for (let i = 0; i < 3; i++) {
            ctx.fillRect(15 + i * 15, 5, 8, 8)
          }
        } else if (enemy.type === 'samurai') {
          ctx.fillStyle = '#dc2626'
          ctx.fillRect(bodyOffset, 10, enemy.width, enemy.height - 10)
          ctx.fillStyle = '#7f1d1d'
          ctx.fillRect(8 + bodyOffset, 0, 24, 15)
        } else {
          ctx.fillStyle = '#7c3aed'
          ctx.fillRect(bodyOffset, 10, enemy.width, enemy.height - 10)
          ctx.fillStyle = '#4c1d95'
          ctx.fillRect(8 + bodyOffset, 0, 24, 15)
        }
        
        ctx.restore()

        // Health bar
        ctx.fillStyle = '#991b1b'
        ctx.fillRect(enemy.pos.x, enemy.pos.y - 12, enemy.width, 5)
        ctx.fillStyle = enemy.type === 'boss' ? '#fbbf24' : '#22c55e'
        ctx.fillRect(enemy.pos.x, enemy.pos.y - 12, enemy.width * (enemy.health / enemy.maxHealth), 5)
        ctx.strokeStyle = '#000'
        ctx.lineWidth = 1
        ctx.strokeRect(enemy.pos.x, enemy.pos.y - 12, enemy.width, 5)
        
        // Enemy type indicator
        ctx.font = '14px Arial'
        ctx.fillText(
          enemy.type === 'boss' ? '👑' : (enemy.type === 'samurai' ? '⚔️' : '🥷'),
          enemy.pos.x + 5, enemy.pos.y - 18
        )
        
        // AI state indicator (debug)
        if (enemy.aiState === 'attack') {
          ctx.fillStyle = 'rgba(220, 38, 38, 0.3)'
          ctx.fillRect(enemy.pos.x - 5, enemy.pos.y - 5, enemy.width + 10, enemy.height + 10)
        }
      })

      // Draw projectiles with trail
      game.projectiles.forEach(proj => {
        ctx.fillStyle = '#8b5cf6'
        ctx.save()
        ctx.translate(proj.pos.x, proj.pos.y)
        ctx.rotate(Math.atan2(proj.vel.y, proj.vel.x))
        
        // Trail
        ctx.globalAlpha = 0.3
        ctx.fillRect(-15, -3, 15, 6)
        ctx.globalAlpha = 1
        
        // Projectile
        ctx.fillRect(-5, -5, 10, 10)
        ctx.restore()
      })

      ctx.restore()

      // UI - Health bar
      ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
      ctx.fillRect(10, 10, 204, 44)
      
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 12px monospace'
      ctx.fillText('HEALTH', 14, 24)
      
      ctx.fillStyle = '#991b1b'
      ctx.fillRect(12, 28, 200, 20)
      ctx.fillStyle = player.health > 50 ? '#22c55e' : (player.health > 25 ? '#fbbf24' : '#dc2626')
      ctx.fillRect(12, 28, 200 * (player.health / player.maxHealth), 20)
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 2
      ctx.strokeRect(12, 28, 200, 20)
      
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 14px monospace'
      ctx.fillText(`${Math.max(0, Math.floor(player.health))}/${player.maxHealth}`, 75, 43)
      
      // UI - Stamina bar
      ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
      ctx.fillRect(10, 58, 204, 34)
      
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 11px monospace'
      ctx.fillText('STAMINA', 14, 70)
      
      ctx.fillStyle = '#1e3a8a'
      ctx.fillRect(12, 74, 200, 14)
      ctx.fillStyle = '#3b82f6'
      ctx.fillRect(12, 74, 200 * (player.stamina / player.maxStamina), 14)
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 1
      ctx.strokeRect(12, 74, 200, 14)
      
      // UI - Score, Wave, and Combo
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 20px monospace'
      ctx.fillText(`Score: ${score}`, 10, 110)
      ctx.fillText(`Wave: ${wave}`, 10, 135)
      
      // Combo counter
      if (game.comboCounter > 1) {
        const comboAlpha = Math.min(1, game.comboResetTimer / 60)
        ctx.globalAlpha = comboAlpha
        ctx.fillStyle = '#fbbf24'
        ctx.font = 'bold 28px monospace'
        ctx.fillText(`${game.comboCounter}x COMBO!`, 10, 170)
        ctx.globalAlpha = 1
      }
      
      // Wave progress
      const totalEnemies = game.enemiesThisWave
      const remaining = totalEnemies - game.enemiesKilled
      if (game.waveActive && totalEnemies > 0) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
        ctx.fillRect(10, 180, 170, 24)
        ctx.fillStyle = wave % 5 === 0 ? '#fbbf24' : '#fff'
        ctx.font = 'bold 14px monospace'
        ctx.fillText(
          wave % 5 === 0 ? `👑 BOSS: ${remaining}/${totalEnemies}` : `Enemies: ${remaining}/${totalEnemies}`,
          15, 196
        )
      }
      
      // Cooldown indicators
      const indicatorX = canvas.width - 120
      
      // Attack cooldown
      ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
      ctx.fillRect(indicatorX, 10, 110, 30)
      
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 11px monospace'
      ctx.fillText('ATTACK', indicatorX + 5, 23)
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
      ctx.fillRect(indicatorX + 5, 25, 100, 10)
      
      if (player.attackCooldown > 0) {
        ctx.fillStyle = '#dc2626'
        ctx.fillRect(indicatorX + 5, 25, 100 * (player.attackCooldown / 20), 10)
      } else if (player.stamina < 20) {
        ctx.fillStyle = '#f97316'
        ctx.fillRect(indicatorX + 5, 25, 100, 10)
      } else {
        ctx.fillStyle = '#22c55e'
        ctx.fillRect(indicatorX + 5, 25, 100, 10)
      }
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 1
      ctx.strokeRect(indicatorX + 5, 25, 100, 10)
      
      // Dash cooldown
      ctx.fillStyle = 'rgba(0, 0, 0, 0.8)'
      ctx.fillRect(indicatorX, 45, 110, 30)
      
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 11px monospace'
      ctx.fillText('DASH', indicatorX + 5, 58)
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
      ctx.fillRect(indicatorX + 5, 60, 100, 10)
      
      if (player.dashCooldown > 0 && !player.dashing) {
        ctx.fillStyle = '#dc2626'
        ctx.fillRect(indicatorX + 5, 60, 100 * (player.dashCooldown / 90), 10)
      } else if (player.stamina < 25) {
        ctx.fillStyle = '#f97316'
        ctx.fillRect(indicatorX + 5, 60, 100, 10)
      } else {
        ctx.fillStyle = '#22c55e'
        ctx.fillRect(indicatorX + 5, 60, 100, 10)
      }
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 1
      ctx.strokeRect(indicatorX + 5, 60, 100, 10)
      
      // Status indicators
      if (player.dashing) {
        ctx.fillStyle = 'rgba(99, 102, 241, 0.9)'
        ctx.fillRect(player.pos.x - 10, player.pos.y - 25, player.width + 20, 15)
        ctx.fillStyle = '#fff'
        ctx.font = 'bold 11px monospace'
        ctx.fillText('INVINCIBLE', player.pos.x - 5, player.pos.y - 14)
      }
      
      if (player.attackCombo > 0 && player.attacking) {
        ctx.fillStyle = 'rgba(251, 191, 36, 0.9)'
        ctx.fillRect(player.pos.x - 10, player.pos.y - 45, player.width + 20, 15)
        ctx.fillStyle = '#000'
        ctx.font = 'bold 11px monospace'
        ctx.fillText(`COMBO ${player.attackCombo + 1}`, player.pos.x - 5, player.pos.y - 34)
      }
    }

    // Game loop
    let animationId: number
    const gameLoop = () => {
      if (gameState === 'playing') {
        updatePlayer()
        updateEnemies()
        updateProjectiles()
        updateParticles()
        updatePowerups()
        updateComboTimer()
        
        // Wave management
        if (!game.waveActive && game.enemies.length === 0) {
          game.waveTimer++
          if (game.waveTimer > 90) {
            setWave(w => w + 1)
            startWave(wave + 1)
            game.waveTimer = 0
          }
        }
        
        if (game.waveActive && game.enemiesKilled >= game.enemiesThisWave && game.enemies.length === 0) {
          game.waveActive = false
        }
        
        draw()
      }
      animationId = requestAnimationFrame(gameLoop)
    }

    gameLoop()

    // Event listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      game.keys[e.key] = true
      
      if (gameState === 'playing') {
        // Attack with combo system
        if (e.key === ' ' && game.player.attackCooldown <= 0 && game.player.stamina >= 15) {
          game.player.attacking = true
          game.player.attackCooldown = 20
          game.player.stamina -= 15
          game.player.comboTimer = 40
          
          if (game.player.attackCombo === 2) {
            playHeavySlash()
            game.player.attackCombo = 0
          } else {
            playSwordSlash()
            game.player.attackCombo++
          }
          
          createSlashTrail(
            game.player.pos.x + (game.player.facingRight ? game.player.width : 0),
            game.player.pos.y + game.player.height / 2,
            game.player.facingRight
          )
        }
        
        // Dash
        if (e.key === 'Shift' && game.player.dashCooldown <= 0 && game.player.stamina >= 25) {
          game.player.dashing = true
          game.player.dashCooldown = 90
          game.player.stamina -= 25
          const dashSpeed = 18
          if (game.player.vel.x !== 0 || game.player.vel.y !== 0) {
            const mag = Math.sqrt(game.player.vel.x ** 2 + game.player.vel.y ** 2)
            game.player.vel.x = (game.player.vel.x / mag) * dashSpeed
            game.player.vel.y = (game.player.vel.y / mag) * dashSpeed
          } else {
            game.player.vel.x = (game.player.facingRight ? 1 : -1) * dashSpeed
          }
          playDash()
          
          // Dash trail
          for (let i = 0; i < 8; i++) {
            game.particles.push({
              pos: { x: game.player.pos.x + game.player.width / 2, y: game.player.pos.y + game.player.height / 2 },
              vel: { x: Math.random() * 2 - 1, y: Math.random() * 2 - 1 },
              life: 20,
              maxLife: 20,
              color: '#6366f1',
              size: 6
            })
          }
        }
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      game.keys[e.key] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      cancelAnimationFrame(animationId)
    }
  }, [gameState, score, wave, muted])

  const startGame = () => {
    setGameState('playing')
    setScore(0)
    setWave(1)
    setComboCount(0)
    
    // Reset game state
    const game = gameRef.current
    game.player = {
      pos: { x: 400, y: 300 },
      vel: { x: 0, y: 0 },
      width: 40,
      height: 50,
      health: 150,
      maxHealth: 150,
      speed: 4,
      attacking: false,
      attackCooldown: 0,
      attackCombo: 0,
      dashCooldown: 0,
      dashing: false,
      facingRight: true,
      stamina: 100,
      maxStamina: 100,
      staminaRegen: 0.3,
      comboTimer: 0,
      invincible: false
    }
    game.enemies = []
    game.projectiles = []
    game.particles = []
    game.powerups = []
    game.waveTimer = 0
    game.waveActive = false
    game.cameraShake = 0
    game.comboCounter = 0
    game.comboResetTimer = 0
    
    // Start first wave
    setTimeout(() => {
      const spawnEnemy = (type: 'samurai' | 'ninja') => {
        const canvas = canvasRef.current
        if (!canvas) return
        
        const side = Math.random() > 0.5
        const enemy: Enemy = {
          pos: {
            x: side ? -50 : canvas.width + 50,
            y: Math.random() * (canvas.height - 100) + 50
          },
          vel: { x: 0, y: 0 },
          width: 40,
          height: 50,
          health: type === 'samurai' ? 80 : 50,
          maxHealth: type === 'samurai' ? 80 : 50,
          speed: type === 'samurai' ? 1.8 : 2.5,
          type,
          attackCooldown: 0,
          facingRight: !side,
          aiState: 'chase',
          staggered: false,
          staggerTimer: 0
        }
        game.enemies.push(enemy)
      }
      
      game.waveActive = true
      game.enemiesThisWave = 6
      game.enemiesKilled = 0
      
      for (let i = 0; i < 4; i++) {
        setTimeout(() => spawnEnemy('samurai'), i * 800)
      }
      for (let i = 0; i < 2; i++) {
        setTimeout(() => spawnEnemy('ninja'), (4 * 800) + (i * 1000))
      }
    }, 2000)
  }

  const resumeGame = () => {
    setGameState('playing')
  }

  const pauseGame = () => {
    setGameState('paused')
  }

  const backToMenu = () => {
    if (score > highScore) {
      setHighScore(score)
    }
    setGameState('menu')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-800 to-zinc-900 flex items-center justify-center p-4">
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="border-4 border-amber-600 rounded-lg shadow-2xl bg-zinc-950"
        />
        
        {gameState === 'menu' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg">
            <Card className="p-8 bg-zinc-900 border-amber-600 border-2 max-w-md">
              <div className="text-center space-y-6">
                <h1 className="text-5xl font-bold text-amber-500 mb-2">
                  Samurai Harashi
                </h1>
                <p className="text-zinc-300 text-lg">
                  Master the blade with combos and special abilities!
                </p>
                
                {showTutorial && (
                  <div className="bg-blue-950/50 border border-blue-600 p-4 rounded-lg space-y-2 text-left text-sm">
                    <div className="flex items-center justify-between">
                      <p className="text-blue-400 font-semibold">New Features:</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowTutorial(false)}
                        className="text-xs h-6 px-2"
                      >
                        Hide
                      </Button>
                    </div>
                    <p className="text-amber-400 font-bold">⚡ 3-Hit Combo System</p>
                    <p className="text-zinc-300 text-xs">• Chain 3 attacks for massive damage!</p>
                    <p className="text-amber-400 font-bold">🎯 Combo Counter</p>
                    <p className="text-zinc-300 text-xs">• Build combos for bonus score multipliers!</p>
                    <p className="text-amber-400 font-bold">💪 Stamina System</p>
                    <p className="text-zinc-300 text-xs">• Manage stamina for attacks & dashes</p>
                    <p className="text-amber-400 font-bold">🎁 Power-ups</p>
                    <p className="text-zinc-300 text-xs">• Health, stamina, and score boosts</p>
                    <p className="text-amber-400 font-bold">👑 Boss Waves</p>
                    <p className="text-zinc-300 text-xs">• Every 5th wave features powerful bosses!</p>
                    <p className="text-amber-400 font-bold">💥 Screen Shake & Particles</p>
                    <p className="text-zinc-300 text-xs">• Satisfying visual feedback on every hit</p>
                  </div>
                )}
                
                {!showTutorial && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowTutorial(true)}
                    className="text-xs text-zinc-400"
                  >
                    Show new features
                  </Button>
                )}
                
                <div className="bg-zinc-800 p-4 rounded-lg space-y-2 text-left text-sm">
                  <p className="text-amber-400 font-semibold">Controls:</p>
                  <p className="text-zinc-300">• WASD / Arrow Keys - Move</p>
                  <p className="text-zinc-300">• Space - Attack (Chain for combo!)</p>
                  <p className="text-zinc-300">• Shift - Dash (Costs stamina)</p>
                </div>
                
                {highScore > 0 && (
                  <p className="text-zinc-400">High Score: {highScore}</p>
                )}
                
                <div className="space-y-3">
                  <Button 
                    onClick={startGame}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white text-xl py-6"
                  >
                    Start Game
                  </Button>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <Link href="/game-guide" className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full border-amber-600 text-amber-500 hover:bg-amber-950"
                      >
                        <BookOpen className="mr-2 h-4 w-4" />
                        Guide
                      </Button>
                    </Link>
                    
                    <Button
                      onClick={() => setMuted(!muted)}
                      variant="outline"
                      className="w-full border-zinc-600 text-zinc-300"
                    >
                      {muted ? '🔇' : '🔊'}
                    </Button>
                  </div>
                  
                  <Link href="/">
                    <Button
                      variant="outline"
                      className="w-full border-zinc-600 text-zinc-400 hover:bg-zinc-800"
                    >
                      <Home className="mr-2 h-4 w-4" />
                      Home
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        )}
        
        {gameState === 'paused' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg">
            <Card className="p-8 bg-zinc-900 border-amber-600 border-2">
              <div className="text-center space-y-6">
                <h2 className="text-4xl font-bold text-amber-500">Paused</h2>
                <div className="bg-zinc-800 p-4 rounded-lg text-left space-y-1 text-sm">
                  <p className="text-zinc-400">Current Score: <span className="text-amber-400 font-bold">{score}</span></p>
                  <p className="text-zinc-400">Wave: <span className="text-amber-400 font-bold">{wave}</span></p>
                  <p className="text-zinc-400">Combo: <span className="text-amber-400 font-bold">{comboCount}x</span></p>
                  <p className="text-zinc-400">High Score: <span className="text-amber-400 font-bold">{highScore}</span></p>
                </div>
                <div className="space-y-3">
                  <Button 
                    onClick={resumeGame}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    Resume
                  </Button>
                  <Link href="/game-guide">
                    <Button
                      variant="outline"
                      className="w-full border-amber-600 text-amber-500 hover:bg-amber-950"
                    >
                      <BookOpen className="mr-2 h-4 w-4" />
                      View Guide
                    </Button>
                  </Link>
                  <Button 
                    onClick={backToMenu}
                    variant="outline"
                    className="w-full border-zinc-600 text-zinc-300"
                  >
                    Main Menu
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
        
        {gameState === 'gameover' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg">
            <Card className="p-8 bg-zinc-900 border-red-600 border-2">
              <div className="text-center space-y-6">
                <h2 className="text-4xl font-bold text-red-500">Game Over</h2>
                <div className="space-y-2">
                  <p className="text-2xl text-zinc-300">Final Score: <span className="text-amber-400 font-bold">{score}</span></p>
                  <p className="text-xl text-zinc-400">Wave Reached: <span className="text-amber-400">{wave}</span></p>
                  <p className="text-xl text-zinc-400">Max Combo: <span className="text-amber-400">{comboCount}x</span></p>
                  {score > highScore && (
                    <p className="text-amber-500 font-semibold animate-pulse">🎉 New High Score! 🎉</p>
                  )}
                </div>
                
                <div className="bg-zinc-800 p-4 rounded-lg text-sm text-zinc-400 space-y-1">
                  <p>💡 Pro Tips:</p>
                  <p>• Build combo chains for bonus damage!</p>
                  <p>• Collect power-ups to stay alive longer</p>
                  <p>• Boss waves (every 5 waves) give huge score</p>
                </div>
                
                <div className="space-y-3">
                  <Button 
                    onClick={startGame}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    Play Again
                  </Button>
                  <Link href="/game-guide">
                    <Button
                      variant="outline"
                      className="w-full border-amber-600 text-amber-500 hover:bg-amber-950"
                    >
                      <BookOpen className="mr-2 h-4 w-4" />
                      Learn Advanced Strategies
                    </Button>
                  </Link>
                  <Button 
                    onClick={backToMenu}
                    variant="outline"
                    className="w-full border-zinc-600 text-zinc-300"
                  >
                    Main Menu
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
        
        {gameState === 'playing' && (
          <Button
            onClick={pauseGame}
            className="absolute top-4 right-4 bg-zinc-800 hover:bg-zinc-700"
          >
            Pause
          </Button>
        )}
      </div>
    </div>
  )
}