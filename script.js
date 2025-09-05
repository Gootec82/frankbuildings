// ================= Existing Code (Untouched) =================
// Mobile Navigation
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    if (navLinks.classList.contains('active')) {
        hamburger.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Three.js 3D Animation for About Section
let scene, camera, renderer;
let cubes = [];

function init() {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(document.getElementById('about-animation').offsetWidth, document.getElementById('about-animation').offsetHeight);
    renderer.setClearColor(0x000000, 0);
    document.getElementById('about-animation').appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    createConstructionObjects();

    window.addEventListener('resize', onWindowResize);

    animate();
}

function createConstructionObjects() {
    const geometry = new THREE.BoxGeometry(1, 1, 1);

    for (let i = 0; i < 15; i++) {
        const material = new THREE.MeshPhongMaterial({
            color: new THREE.Color(Math.random() * 0x888888 + 0x777777),
            shininess: 100,
            specular: 0xffffff
        });

        const cube = new THREE.Mesh(geometry, material);

        cube.position.x = (Math.random() - 0.5) * 10;
        cube.position.y = (Math.random() - 0.5) * 10;
        cube.position.z = (Math.random() - 0.5) * 10;

        cube.rotation.x = Math.random() * Math.PI;
        cube.rotation.y = Math.random() * Math.PI;

        cube.userData = {
            velocity: {
                x: (Math.random() - 0.5) * 0.02,
                y: (Math.random() - 0.5) * 0.02,
                z: (Math.random() - 0.5) * 0.02,
                rotation: (Math.random() - 0.5) * 0.05
            }
        };

        scene.add(cube);
        cubes.push(cube);
    }

    const craneGeometry = new THREE.CylinderGeometry(0.1, 0.1, 4, 32);
    const craneMaterial = new THREE.MeshPhongMaterial({
        color: 0xf39c12,
        shininess: 100,
        specular: 0xffffff
    });
    const crane = new THREE.Mesh(craneGeometry, craneMaterial);
    crane.rotation.x = Math.PI / 2;
    scene.add(crane);
}

function animate() {
    requestAnimationFrame(animate);

    cubes.forEach(cube => {
        cube.rotation.x += cube.userData.velocity.rotation;
        cube.rotation.y += cube.userData.velocity.rotation;

        cube.position.x += cube.userData.velocity.x;
        cube.position.y += cube.userData.velocity.y;
        cube.position.z += cube.userData.velocity.z;

        if (Math.abs(cube.position.x) > 5) cube.userData.velocity.x *= -1;
        if (Math.abs(cube.position.y) > 5) cube.userData.velocity.y *= -1;
        if (Math.abs(cube.position.z) > 5) cube.userData.velocity.z *= -1;
    });

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = document.getElementById('about-animation').offsetWidth / document.getElementById('about-animation').offsetHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(document.getElementById('about-animation').offsetWidth, document.getElementById('about-animation').offsetHeight);
}

init();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });

            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
});


// ================= Custom Success Message For Forms =================
function handleFormMessage(formSelector, successText, timeout = 15000) {
  const form = document.querySelector(formSelector);
  if (!form) return;

  // Create message element per form
  const message = document.createElement("div");
  message.className = "form-message";
  form.appendChild(message);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    message.textContent = successText;
    message.classList.add("show");

    // Fade out after timeout (default 15s)
    setTimeout(() => {
      message.classList.add("hide");
      setTimeout(() => {
        message.classList.remove("show", "hide");
        message.textContent = "";
      }, 600);
    }, timeout);

    form.reset();
  });
}

// Apply separately
handleFormMessage(".contact-form form", "✅ Thanks, we'll get back to you soon!", 20000);  // 20s
handleFormMessage(".newsletter-form", "📩 Thanks for subscribing!", 15000);  // 15s