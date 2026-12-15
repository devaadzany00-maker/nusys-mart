import type { ProductIconSpec } from '../types/store'

export function ProductRealIcon({
  icon,
  className = 'h-11 w-11',
}: {
  icon: ProductIconSpec
  className?: string
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={icon.viewBox}
      role="img"
      aria-label={`Ikon ${icon.title}`}
      className={className}
    >
      <title>{icon.title}</title>
      {icon.shapes.map((shape, idx) => {
        if (shape.kind === 'rect') {
          return (
            <rect
              key={idx}
              x={shape.x}
              y={shape.y}
              width={shape.width}
              height={shape.height}
              rx={shape.rx}
              fill={shape.fill}
            />
          )
        }
        if (shape.kind === 'circle') {
          return (
            <circle key={idx} cx={shape.cx} cy={shape.cy} r={shape.r} fill={shape.fill} />
          )
        }
        return (
          <path key={idx} d={shape.d} fill={shape.fill} fillRule={shape.fillRule} />
        )
      })}
    </svg>
  )
}
