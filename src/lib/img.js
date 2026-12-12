const files = import.meta.glob('../assets/img/*.webp', { eager: true, import: 'default' })

const byName = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]),
)

export const img = (name) => {
  if (!byName[name]) console.warn(`Missing image: ${name}`)
  return byName[name]
}
