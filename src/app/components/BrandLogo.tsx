const SPRITE_WIDTH = 941
const SPRITE_HEIGHT = 331

const LOGO_REGIONS = {
  'omp-horizontal': {
    x: 26,
    y: 96,
    width: 188,
    height: 103,
    alt: 'Logo Instituto OMP horizontal',
  },
  'omp-bloco': {
    x: 248,
    y: 72,
    width: 243,
    height: 152,
    alt: 'Logo Instituto OMP em bloco',
  },
  'arvore-generosa-selo': {
    x: 520,
    y: 68,
    width: 165,
    height: 165,
    alt: 'Logo Árvore Generosa',
  },
  'plante-o-futuro': {
    x: 737,
    y: 70,
    width: 143,
    height: 178,
    alt: 'Logo Plante o Futuro',
  },
} as const

export type BrandLogoVariant = keyof typeof LOGO_REGIONS

interface BrandLogoProps {
  variant: BrandLogoVariant
  height?: number
  alt?: string
  className?: string
}

export function BrandLogo({ variant, height, alt, className }: BrandLogoProps) {
  const region = LOGO_REGIONS[variant]
  const displayHeight = height ?? region.height
  const scale = displayHeight / region.height
  const displayWidth = Math.round(region.width * scale)

  return (
    <div
      className={`relative overflow-hidden shrink-0 ${className ?? ''}`.trim()}
      style={{ width: `${displayWidth}px`, height: `${displayHeight}px` }}
    >
      <img
        src="/logos_omp.png"
        alt={alt ?? region.alt}
        draggable={false}
        className="select-none max-w-none"
        style={{
          width: `${SPRITE_WIDTH * scale}px`,
          height: `${SPRITE_HEIGHT * scale}px`,
          transform: `translate(${-region.x * scale}px, ${-region.y * scale}px)`,
        }}
      />
    </div>
  )
}
