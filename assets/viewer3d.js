/**
 * Interactive Three.js STL Hardware Viewer for I-VAMOS (CHI '26)
 * Lazy-loaded on demand when the user opens the 3D Models modal.
 */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { STLLoader } from "three/addons/loaders/STLLoader.js";

const MODEL_CATALOG = {
  original: {
    label: "Original (7)",
    summary: "Original CHI '26 study prototype (ballot guide, 4-part spring stamp, and fixed webcam stand).",
    parts: [
      {
        id: "orig-main-plate",
        group: "Ballot Slide Frame",
        name: "Main Plate",
        file: "assets/models/ivamos/original/ballot_slide_main_plate.stl",
        desc: "Primary slotted base guiding paper ballot alignment beneath the overhead reading window."
      },
      {
        id: "orig-paper-guard",
        group: "Ballot Slide Frame",
        name: "Paper Guard",
        file: "assets/models/ivamos/original/ballot_slide_paper_guard.stl",
        desc: "Retaining rail that keeps the paper ballot flat while sliding vertically."
      },
      {
        id: "orig-stamp-lower",
        group: "Spring-Loaded Stamp",
        name: "Lower Housing",
        file: "assets/models/ivamos/original/stamp_lower_part.stl",
        desc: "Lower sleeve aligning the voting stamp directly over the candidate marking column."
      },
      {
        id: "orig-stamp-upper",
        group: "Spring-Loaded Stamp",
        name: "Upper Housing",
        file: "assets/models/ivamos/original/stamp_upper_part.stl",
        desc: "Upper guide housing supporting vertical spring-loaded actuation."
      },
      {
        id: "orig-stamp-knob",
        group: "Spring-Loaded Stamp",
        name: "Knob Cover",
        file: "assets/models/ivamos/original/stamp_cover_knob.stl",
        desc: "Tactile top cap pressed by the voter to stamp the ballot."
      },
      {
        id: "orig-stamp-rod",
        group: "Spring-Loaded Stamp",
        name: "Plunger Rod",
        file: "assets/models/ivamos/original/stamp_rod.stl",
        desc: "Internal rod transmitting downward press force to the stamp head."
      },
      {
        id: "orig-webcam-stand",
        group: "Webcam Stand",
        name: "Fixed Camera Stand",
        file: "assets/models/ivamos/original/webcam_stand_fixed.stl",
        desc: "Overhead mount holding the UVC webcam at a fixed focal distance above the ballot ROI."
      }
    ]
  },
  extended: {
    label: "Extended (6)",
    summary: "Extended hardware revision with an enlarged ballot guide and consolidated upper stamp + rod.",
    parts: [
      {
        id: "ext-main-plate",
        group: "Ballot Slide Frame",
        name: "Main Plate (Extended)",
        file: "assets/models/ivamos/extended/ballot_slide_main_plate.stl",
        desc: "Extended ballot slide plate accommodating wider/longer paper ballot formats."
      },
      {
        id: "ext-paper-guard",
        group: "Ballot Slide Frame",
        name: "Paper Guard (Extended)",
        file: "assets/models/ivamos/extended/ballot_slide_paper_guard.stl",
        desc: "Reinforced paper guide rail for the extended slide frame."
      },
      {
        id: "ext-stamp-lower",
        group: "Spring-Loaded Stamp",
        name: "Lower Housing (Extended)",
        file: "assets/models/ivamos/extended/stamp_lower_part.stl",
        desc: "Refined lower stamp sleeve with improved alignment tolerance."
      },
      {
        id: "ext-stamp-upper-rod",
        group: "Spring-Loaded Stamp",
        name: "Upper Housing + Rod",
        file: "assets/models/ivamos/extended/stamp_upper_rod.stl",
        desc: "Consolidated single-piece upper housing and plunger rod for simpler assembly."
      },
      {
        id: "ext-stamp-knob",
        group: "Spring-Loaded Stamp",
        name: "Knob Cover",
        file: "assets/models/ivamos/extended/stamp_cover_knob.stl",
        desc: "Top pressing cap for the revised spring-loaded stamp."
      },
      {
        id: "ext-stamp-pin",
        group: "Spring-Loaded Stamp",
        name: "Fixing Pin",
        file: "assets/models/ivamos/extended/stamp_fixing_pin.stl",
        desc: "Locking pin securing the spring-loaded stamp assembly."
      }
    ]
  }
};

class IVamosViewer3D {
  constructor(modal) {
    this.modal = modal;
    this.canvasHost = modal.querySelector("#viewer3d-canvas-host");
    this.partListEl = modal.querySelector("#viewer3d-part-list");
    this.versionSummaryEl = modal.querySelector("#viewer3d-version-summary");
    this.versionBtns = Array.from(modal.querySelectorAll("[data-model-version]"));
    this.statsEl = modal.querySelector("#viewer3d-stats");
    this.statusEl = modal.querySelector("#viewer3d-status");
    this.captionEl = modal.querySelector("#viewer3d-caption");
    this.downloadBtn = modal.querySelector("#viewer3d-download");
    this.rotateBtn = modal.querySelector("#viewer3d-autorotate");
    this.wireframeBtn = modal.querySelector("#viewer3d-wireframe");
    this.resetBtn = modal.querySelector("#viewer3d-reset");

    this.currentVersion = "original";
    this.currentPart = null;
    this.wireframe = false;
    this.autoRotate = true;
    this.rafId = null;
    this.isOpen = false;
    this.loader = new STLLoader();
    this.geometryCache = new Map();
    this.loadToken = 0;

    this.defaultCamPos = new THREE.Vector3(1.6, 1.25, 1.9);
    this.defaultTarget = new THREE.Vector3(0, 0, 0);

    this._initScene();
    this._bindControls();
    this._renderPartList();
    this.selectPart(MODEL_CATALOG.original.parts[0]);
  }

  _initScene() {
    this.scene = new THREE.Scene();

    const w = this.canvasHost.clientWidth || 640;
    const h = this.canvasHost.clientHeight || 440;

    this.camera = new THREE.PerspectiveCamera(38, w / h, 0.01, 5000);
    this.camera.position.copy(this.defaultCamPos);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.canvasHost.innerHTML = "";
    this.canvasHost.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.autoRotate = this.autoRotate;
    this.controls.autoRotateSpeed = 1.4;

    // 3-point studio lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 0.95);
    hemi.position.set(0, 200, 0);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(160, 220, 180);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    rimLight.position.set(-160, 80, -140);
    this.scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xf8fafc, 0.35);
    fillLight.position.set(0, -140, 100);
    this.scene.add(fillLight);

    this.gridHelper = new THREE.GridHelper(320, 16, 0x94a3b8, 0xcbd5e1);
    this.gridHelper.material.opacity = 0.38;
    this.gridHelper.material.transparent = true;
    this.scene.add(this.gridHelper);

    this.material = new THREE.MeshStandardMaterial({
      color: 0x3b66a8,
      roughness: 0.42,
      metalness: 0.12,
      wireframe: false
    });

    this.mesh = null;

    this.resizeObserver = new ResizeObserver(() => this._resize());
    this.resizeObserver.observe(this.canvasHost);
    this._syncTheme();
  }

  _syncTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    this.material.color.setHex(isDark ? 0x6ea0e6 : 0x355f9e);
    if (this.gridHelper) {
      this.scene.remove(this.gridHelper);
      this.gridHelper.geometry.dispose();
      this.gridHelper = new THREE.GridHelper(
        320,
        16,
        isDark ? 0x475569 : 0x94a3b8,
        isDark ? 0x1e293b : 0xdbe4ef
      );
      this.gridHelper.material.opacity = isDark ? 0.5 : 0.45;
      this.gridHelper.material.transparent = true;
      this.scene.add(this.gridHelper);
    }
  }

  _bindControls() {
    this.versionBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const ver = btn.getAttribute("data-model-version");
        if (!ver || ver === this.currentVersion || !MODEL_CATALOG[ver]) return;
        this.currentVersion = ver;
        this.versionBtns.forEach((b) =>
          b.setAttribute("aria-pressed", b === btn ? "true" : "false")
        );
        this._renderPartList();
        this.selectPart(MODEL_CATALOG[ver].parts[0]);
      });
    });

    if (this.rotateBtn) {
      this.rotateBtn.addEventListener("click", () => {
        this.autoRotate = !this.autoRotate;
        this.controls.autoRotate = this.autoRotate;
        this.rotateBtn.setAttribute("aria-pressed", this.autoRotate ? "true" : "false");
      });
    }

    if (this.wireframeBtn) {
      this.wireframeBtn.addEventListener("click", () => {
        this.wireframe = !this.wireframe;
        this.material.wireframe = this.wireframe;
        this.wireframeBtn.setAttribute("aria-pressed", this.wireframe ? "true" : "false");
      });
    }

    if (this.resetBtn) {
      this.resetBtn.addEventListener("click", () => this.resetView());
    }
  }

  _renderPartList() {
    const catalog = MODEL_CATALOG[this.currentVersion];
    if (this.versionSummaryEl) {
      this.versionSummaryEl.textContent = catalog.summary;
    }

    const groups = new Map();
    catalog.parts.forEach((part) => {
      if (!groups.has(part.group)) groups.set(part.group, []);
      groups.get(part.group).push(part);
    });

    this.partListEl.innerHTML = "";
    groups.forEach((parts, groupName) => {
      const heading = document.createElement("div");
      heading.className = "viewer3d-group-label";
      heading.textContent = groupName;
      this.partListEl.appendChild(heading);

      parts.forEach((part) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "viewer3d-part-btn";
        btn.setAttribute("data-part-id", part.id);
        btn.setAttribute(
          "aria-pressed",
          this.currentPart && this.currentPart.id === part.id ? "true" : "false"
        );
        btn.textContent = part.name;
        btn.addEventListener("click", () => this.selectPart(part));
        this.partListEl.appendChild(btn);
      });
    });
  }

  async selectPart(part) {
    this.currentPart = part;
    const token = ++this.loadToken;

    this.partListEl.querySelectorAll(".viewer3d-part-btn").forEach((b) => {
      b.setAttribute(
        "aria-pressed",
        b.getAttribute("data-part-id") === part.id ? "true" : "false"
      );
    });

    if (this.captionEl) {
      this.captionEl.textContent = `${part.group} — ${part.name}: ${part.desc}`;
    }
    if (this.downloadBtn) {
      this.downloadBtn.href = part.file;
      this.downloadBtn.download = part.file.split("/").pop();
    }
    if (this.statusEl) {
      this.statusEl.textContent = `Loading ${part.name}...`;
      this.statusEl.hidden = false;
    }

    try {
      let geometry = this.geometryCache.get(part.file);
      if (!geometry) {
        geometry = await new Promise((resolve, reject) => {
          this.loader.load(part.file, resolve, undefined, reject);
        });
        geometry.computeVertexNormals();
        this.geometryCache.set(part.file, geometry);
      }
      if (token !== this.loadToken) return;

      this._displayGeometry(geometry);
      if (this.statusEl) {
        this.statusEl.hidden = true;
      }
    } catch (err) {
      if (token !== this.loadToken) return;
      if (this.statusEl) {
        this.statusEl.textContent = "Failed to load 3D STL model.";
        this.statusEl.hidden = false;
      }
    }
  }

  _displayGeometry(sourceGeometry) {
    if (this.mesh) {
      this.scene.remove(this.mesh);
      this.mesh.geometry.dispose();
    }

    const geometry = sourceGeometry.clone();
    geometry.computeBoundingBox();
    const box = geometry.boundingBox;
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // Center X/Z and place bottom face cleanly on the grid plane (Y = 0)
    geometry.translate(-center.x, -box.min.y, -center.z);
    geometry.computeBoundingSphere();

    this.mesh = new THREE.Mesh(geometry, this.material);
    this.scene.add(this.mesh);

    // Adjust grid scale relative to model footprint
    const maxDim = Math.max(size.x, size.y, size.z, 10);
    const gridScale = Math.max(maxDim * 2.2 / 320, 0.25);
    this.gridHelper.scale.set(gridScale, 1, gridScale);

    // Frame camera smoothly to fit bounding sphere
    const radius = geometry.boundingSphere ? geometry.boundingSphere.radius : maxDim * 0.6;
    const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const dist = Math.max((radius / Math.sin(fovRad / 2)) * 1.32, 24);

    this.defaultTarget.set(0, size.y * 0.45, 0);
    this.defaultCamPos.set(
      dist * 0.66,
      size.y * 0.45 + dist * 0.48,
      dist * 0.72
    );
    this.camera.near = Math.max(dist / 500, 0.05);
    this.camera.far = Math.max(dist * 25, 2000);
    this.camera.updateProjectionMatrix();
    this.resetView();

    const triangles = geometry.index
      ? Math.round(geometry.index.count / 3)
      : Math.round(geometry.attributes.position.count / 3);
    if (this.statsEl) {
      this.statsEl.textContent =
        `${size.x.toFixed(1)} × ${size.z.toFixed(1)} × ${size.y.toFixed(1)} mm · ${triangles.toLocaleString()} tris`;
    }
  }

  resetView() {
    this.camera.position.copy(this.defaultCamPos);
    this.controls.target.copy(this.defaultTarget);
    this.controls.update();
  }

  _resize() {
    if (!this.isOpen) return;
    const w = this.canvasHost.clientWidth;
    const h = this.canvasHost.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  _animate() {
    if (!this.isOpen) return;
    this.rafId = window.requestAnimationFrame(() => this._animate());
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  open() {
    this.isOpen = true;
    this._syncTheme();
    this._resize();
    this._animate();
  }

  close() {
    this.isOpen = false;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}

let instance = null;

export function openIVamos3DViewer(modal) {
  if (!instance) {
    instance = new IVamosViewer3D(modal);
  }
  instance.open();
  return instance;
}

export function closeIVamos3DViewer() {
  if (instance) {
    instance.close();
  }
}
