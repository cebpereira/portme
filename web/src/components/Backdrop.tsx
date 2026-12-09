import DotGrid from '@/components/DotGrid'
import { useTheme } from '@/lib/theme'

const COLORS = {
  dark: { base: '#1c2630', active: '#10b981' },
  light: { base: '#cfd8df', active: '#047857' },
}

export function Backdrop() {
  const { theme } = useTheme()
  const colors = COLORS[theme]

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_right,#000_20%,transparent_75%)]"
    >
      <DotGrid
        key={theme}
        dotSize={3}
        gap={26}
        baseColor={colors.base}
        activeColor={colors.active}
        proximity={140}
        clickShock={false}
      />
    </div>
  )
}
