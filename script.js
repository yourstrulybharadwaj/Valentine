// 4.5 Years Countdown
const countdown = document.getElementById("countdown");

const now = new Date();
const weddingDate = new Date();
weddingDate.setMonth(weddingDate.getMonth() + 54);

function updateCountdown() {
  const diff = weddingDate - new Date();
  const days = Math.floor(diff / (1000*60*60*24));
  countdown.innerHTML = `${days} days until forever 💍`;
}

setInterval(updateCountdown,1000);
updateCountdown();


// 3D Rose (Simple WebGL Shape)
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75,1,0.1,1000);
const renderer = new THREE.WebGLRenderer({canvas:document.getElementById("roseCanvas"), alpha:true});
renderer.setSize(300,300);

const geometry = new THREE.TorusKnotGeometry(1,0.4,100,16);
const material = new THREE.MeshStandardMaterial({color:0xff4d6d});
const rose = new THREE.Mesh(geometry,material);

scene.add(rose);

const light = new THREE.PointLight(0xffffff,1);
light.position.set(5,5,5);
scene.add(light);

camera.position.z = 4;

function animate() {
  requestAnimationFrame(animate);
  rose.rotation.x += 0.01;
  rose.rotation.y += 0.01;
  renderer.render(scene,camera);
}

animate();
