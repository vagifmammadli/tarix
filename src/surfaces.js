import * as THREE from 'three';

// A tileable grain map gives the grazing light small surface variations.
export function grainMap(repeat) {
  const size = 128;
  const bytes = new Uint8Array(size * size * 4);
  let seed = 371;
  for (let i = 0; i < bytes.length; i += 4) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const value = 200 + Math.floor(seed / 4294967296 * 55);
    bytes.set([value, value, value, 255], i);
  }
  const texture = new THREE.DataTexture(bytes, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

export function landscape(id) {
  const palette = {
    prehistoric: ['#b8a787', '#78846a', 6],
    medieval: ['#ada99c', '#697c78', 9],
    estate: ['#a4a278', '#7a8967', 4],
  };
  const [soil, ridge, height] = palette[id];
  const group = new THREE.Group();
  const texture = grainMap(18);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(100, 96), new THREE.MeshStandardMaterial({color: soil, map: texture, roughness: 1}));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -.1;
  ground.receiveShadow = true;
  group.add(ground);
  const geometry = new THREE.RingGeometry(36, 91, 96, 10);
  geometry.rotateX(-Math.PI / 2);
  const points = geometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i), z = points.getZ(i);
    const t = (Math.hypot(x, z) - 36) / 55;
    const wave = .6 + .22 * Math.sin(x * .086 + z * .042) + .16 * Math.cos(z * .13);
    points.setY(i, -.15 + height * Math.sin(t * Math.PI) * wave);
  }
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({color: ridge, roughness: 1})));
  return group;
}
