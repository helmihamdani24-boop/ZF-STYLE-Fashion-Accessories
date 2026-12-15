document.addEventListener("DOMContentLoaded", () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  const art = document.querySelector(".hero-art");
  const orbit = document.querySelector(".art-orbit");
  if (!art || !orbit) return;
  // Lightweight CSS motion is the fallback; Three.js decorative layer is optional.
  if (window.THREE) {
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, .1, 100);
      camera.position.z = 5;
      const renderer = new THREE.WebGLRenderer({alpha:true,antialias:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(180,180);
      renderer.domElement.setAttribute("aria-hidden","true");
      Object.assign(renderer.domElement.style,{position:"absolute",right:"3%",top:"5%",width:"180px",height:"180px",pointerEvents:"none",zIndex:"2",opacity:".55"});
      art.appendChild(renderer.domElement);
      const geometry = new THREE.TorusGeometry(1.1,.008,6,120);
      const material = new THREE.MeshBasicMaterial({color:0x8b865c,transparent:true,opacity:.75});
      const ring = new THREE.Mesh(geometry,material); scene.add(ring);
      let frame = 0;
      const animate = () => { frame = requestAnimationFrame(animate); ring.rotation.z += .0015; renderer.render(scene,camera); };
      animate();
      window.addEventListener("pagehide", () => cancelAnimationFrame(frame), {once:true});
    } catch (e) { console.warn("Decorative motion fallback active.", e); }
  }
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = Math.min(window.scrollY, 650);
      orbit.style.transform = `translateY(${y * .035}px) rotate(${y * .012}deg)`;
      ticking = false;
    });
  }, {passive:true});
});