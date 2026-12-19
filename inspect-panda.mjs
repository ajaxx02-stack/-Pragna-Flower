import fs from 'fs'

const file = fs.readFileSync('./public/models/panda.glb')
const length = file.readUInt32LE(12)

const gltf = JSON.parse(file.toString('utf8', 20, 20 + length))

console.log('PANDA MODEL DETAILS')

gltf.accessors?.forEach((a, i) => {
  if (a.type === 'VEC3' && a.min && a.max) {
    console.log('Accessor:', i)
    console.log('Minimum:', a.min)
    console.log('Maximum:', a.max)
  }
})

console.log('\nNODE TRANSFORMS')

gltf.nodes?.forEach((n) => {
  console.log({
    name: n.name,
    translation: n.translation,
    rotation: n.rotation,
    scale: n.scale
  })
})