/*
  ALL SITE CONTENT LIVES HERE.
  ------------------------------------------------------------------
  Media entries:
    { type: "image", src: "assets/...jpg", caption: "..." }
    { type: "video", src: "assets/...mp4", poster: "assets/...jpg", caption: "...", loop: true }
    { youtube: "VIDEO_ID", caption: "..." }        // embeds YouTube instead of a local file
  Any file that doesn't exist yet is hidden on the page, so you can list media here
  before you have it, then drop the files into /assets and they appear automatically.
  "loop: true" makes a short clip autoplay silently on loop (good for feature GIF-style clips).
*/
window.PORTFOLIO = {
  profile: {
    name: "Anish Murthy",
    role: "Graphics & engine programmer",
    intro:
      "I build renderers, engine systems and the games that run on them. My recent work includes a real-time Vulkan path tracer and LaurelEye, an ECS-based C++ engine.",
    location: "Redmond, WA",
    email: "anish.murthy.dev@gmail.com",
    resume: "assets/Anish_Murthy_Resume.pdf",
    links: [
      { label: "GitHub", url: "https://github.com/murthyanish" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/murthy-anish" },
    ],
    about: [
      "I'm a graphics and engine programmer with an M.S. in Computer Science from DigiPen Institute of Technology (2026). Most of my time goes into rendering — rasterized PBR pipelines, path tracing, GPU resource management — and the engine architecture around it.",
      "Before DigiPen I spent five years as a software engineer at Epsilon, most recently as a Senior Software Engineer building cloud infrastructure, access control and automation across AWS and Azure. That's where I picked up my habits around tooling, build pipelines and systems that other people depend on.",
    ],
  },

  /* ---------------- ENGINES: the main showcase ---------------- */
  engines: [
    {
      id: "vulkan",
      name: "Real-Time Vulkan Path Tracer",
      short: "the path tracer",
      tagline: "A hybrid renderer: PBR rasterization alongside an explicit light-transport path tracer, written from scratch in C++ and Vulkan.",
      period: "Aug – Dec 2025",
      role: "Solo",
      stack: ["C++", "Vulkan", "GLSL"],
      repo: "",
      hero: { type: "video", src: "assets/vulkan/hero.mp4", poster: "assets/vulkan/hero.png", caption: "Path tracer overview" },
      summary:
        "The renderer runs a path tracer that resolves full light transport, converging over frames through accumulation with history tracking.",
      features: [
        {
          id: "path-tracing",
          title: "Explicit light-transport path tracing",
          summary: "Physically based path tracing that uses Monte-Carlo estimation with explicit shadow rays.",
          details: [
            "Light rays are generated from the eye towards pixels on screen with a randomly selected max bounce depth. At each bounce, an incoming ray is selected randomly using cosine weighting and accommodating for the specular properties of the surface.",
            "Using Monte-Carlo estimation, I accumulate the effect of these random light rays on each pixel over many frames to give a final render of the scene.",
            "At each bounce, I randomly choose to cast a shadow ray, which is a ray towards a randomly selected light source in the scene. This helps converge the final render faster, since we sample more relevant rays early."
          ],
          tags: ["Path tracing", "Monte Carlo", "PBR"],
          media: [
            { type: "video", src: "assets/vulkan/path-tracing.mp4", poster: "assets/vulkan/path-tracing.jpg", caption: "Converging path-traced frame", loop: true },
            { type: "image", src: "assets/vulkan/path-tracing-1.jpg", caption: "Indirect lighting" },
            { type: "image", src: "assets/vulkan/path-tracing-2.jpg", caption: "Soft shadows from area lights" },
          ],
        },
        {
          id: "rt-shaders",
          title: "Custom ray generation, intersection & shading shaders",
          summary: "Hand-written ray generation, intersection and shading stages instead of relying on a library pipeline.",
          details: [
            "Ray generation shader: The camera ray, the Monte Carlo bounce loop, material lookup, light sampling, MIS weighting, reprojection and writing the buffers.",
            "Closest-hit shader: It only reports where the ray hit,  returning instance and primitive index, barycentrics, position and distance. Material lookup and shading logic is in the raygen shader to keep this small.",
            "Miss shader: Sets `payload.hit = false`.",
            "Shadow rays reuse the same closest hit and miss shaders with `TerminateOnFirstHit` and `SkipClosestHit`, since we only care about it being able to reach the light."
          ],
          tags: ["Shaders", "Ray tracing"],
          media: [
            { type: "image", src: "assets/vulkan/shaders-1.jpg", caption: "Shader stage debug view" },
          ],
        },
        {
          id: "accumulation",
          title: "Temporal accumulation & history tracking",
          summary: "Samples accumulate across frames, with history tracking so the image converges when the camera is still and resets cleanly when it moves.",
          details: [
            "Pixels accumulate ray info as long as the screen is still. This allows the image to eventually converge to a stable image.",
            "History tracking allows the render to retain object color when the camera shifts instead of just invalidating the entire screen.",
          ],
          tags: ["Accumulation", "Temporal"],
          media: [
            { type: "video", src: "assets/vulkan/accumulation.mp4", caption: "History tracking", loop: true },
          ],
        },
        {
          id: "raster",
          title: "PBR scanline rasterizer",
          summary: "A physically based rasterization path over the same scene, for real-time preview and side-by-side comparison with the path tracer.",
          tags: ["Rasterization", "PBR"],
          media: [
            { type: "image", src: "assets/vulkan/raster-vs-pt.jpg", caption: "Raster vs. path traced" },
          ],
        },
      ],
    },
    {
      id: "hawthorne",
      name: "Hawthorne Engine",
      short: "Hawthorne",
      tagline: "A C++ and OpenGL engine with a deferred PBR renderer, built around a render graph that makes new passes easy to add.",
      period: "Aug 2024 – Mar 2025",
      role: "Team of 4 · rendering, physics & core systems",
      stack: ["C++", "OpenGL", "GLSL", "Compute shaders"],
      repo: "",
      hero: { type: "video", src: "assets/hawthorne/hero.mp4", poster: "assets/hawthorne/hero.jpg", caption: "Hawthorne Engine overview" },
      summary:
        "On a four-person team, I was the sole owner of rendering and also built the physics and core systems myself. The rendering parts I'm most proud of are the render graph and the shadow management system, which let me add effects such as ambient occlusion and soft shadows without refactoring the engine. The physics system and the VQS-based scene graph are the other highlights.",
      features: [
        {
          id: "render-graph",
          title: "Scene-configurable render graph",
          summary: "A standard way to declare and add render passes of different types, so new techniques slot in without changes to the rest of the engine.",
          details: [
            "Each scene composes its own passes in C++, from UI-only passes for menus to the full deferred pipeline for gameplay.",
            "Ambient occlusion and soft shadows were both added as passes on top of this system.",
          ],
          tags: ["Architecture", "Render graph"],
          media: [{ type: "image", src: "assets/hawthorne/render-graph.jpg", caption: "Pass order in a frame capture" }],
        },
        {
          id: "shadows",
          title: "Soft shadows with moment shadow maps",
          summary: "A shadow management system that renders moment shadow maps for point lights and softens them with a Gaussian blur in a compute shader.",
          details: [
            "Shadows are cast downwards only, not in all directions around the light. I scoped it this way because the scene I built it for had a single point light overhead.",
          ],
          tags: ["Shadows", "Compute"],
          media: [
            { type: "video", src: "assets/hawthorne/shadows.mp4", poster: "assets/hawthorne/shadows.jpg", caption: "Soft shadows from an overhead point light", loop: true },
            { type: "image", src: "assets/hawthorne/shadows-compare.jpg", caption: "Without blur vs. with blur" },
          ],
        },
        {
          id: "deferred",
          title: "Deferred PBR with 1,000+ lights",
          summary: "A deferred renderer with physically based shading, that runs at 40–50 FPS with more than 1,000 point lights and 1,000 objects, with shadows turned off.",
          details: [
            "Many-light test: 1,000 point lights placed in a cubic region with random colors and intensities. Each light's range was picked at random, from 0.1 to 1 times the region's side length.",
            "Full-effects test: one point light over 1,000+ bunny meshes with random positions, orientations and sizes, with IBL, ambient occlusion and soft shadows enabled.",
            "Both tests ran at 40–50 FPS at 720p on an RTX 4080 laptop GPU.",
            "GPU data is organized by update frequency, so per-frame camera and animation buffers stay separate from static data.",
          ],
          tags: ["Deferred", "PBR", "OpenGL"],
          media: [
            { type: "video", src: "assets/hawthorne/lights.mp4", poster: "assets/hawthorne/lights.jpg", caption: "1,000 point lights, shadows off", loop: true },
            { type: "image", src: "assets/hawthorne/bunnies.jpg", caption: "1,000 bunnies with IBL, AO and soft shadows" },
            { type: "image", src: "assets/hawthorne/gbuffer.jpg", caption: "G-buffer breakdown" },
          ],
        },
        {
          id: "ssao",
          title: "Screen-space ambient occlusion",
          summary: "SSAO smoothed by a bilateral blur in a compute shader, which removes noise while keeping edges sharp.",
          tags: ["SSAO", "Compute"],
          media: [
            { type: "image", src: "assets/hawthorne/ssao-compare.jpg", caption: "SSAO off vs. on" },
            { type: "image", src: "assets/hawthorne/ssao-buffer.jpg", caption: "Occlusion buffer" },
          ],
        },
        {
          id: "ibl",
          title: "Image-based lighting, reflections & HDR",
          summary: "Environment lighting and reflections, resolved through HDR tone mapping.",
          tags: ["IBL", "Reflections", "HDR"],
          media: [
            { type: "image", src: "assets/hawthorne/ibl.jpg", caption: "Materials under image-based lighting" },
            { type: "image", src: "assets/hawthorne/reflections.jpg", caption: "Reflections" },
          ],
        },
        {
          id: "physics",
          title: "Rigid-body physics",
          summary: "A custom 3D physics system I wrote from scratch, simulating more than 100 dynamic objects in real time.",
          details: [
            "Collision detection and response for spheres, AABBs and OBBs. Mesh colliders are not supported.",
            "Semi-implicit Euler integration, with static objects excluded from pairwise checks.",
            "A fixed timestep decouples physics from rendering.",
          ],
          tags: ["Physics", "Collision", "OBB"],
          media: [{ type: "video", src: "assets/hawthorne/physics.mp4", poster: "assets/hawthorne/physics.jpg", caption: "Rigid-body collisions", loop: true }],
        },
        {
          id: "scene-graph",
          title: "Scene graph & VQS transforms",
          summary: "A scene graph with full node trees, where every transform is stored as a VQS: a vector, a quaternion and a scale.",
          details: [
            "Parent transforms propagate down the tree to their children.",
            "It sits on the ECS and core math library I built for Hawthorne, which were later reused in LaurelEye.",
          ],
          tags: ["Scene graph", "VQS", "ECS", "Math"],
          media: [{ type: "video", src: "assets/hawthorne/scene-graph.mp4", poster: "assets/hawthorne/scene-graph.jpg", caption: "Parent and child nodes moving together", loop: true }],
        },
        {
          id: "dither",
          title: "Obra Dinn-style dithering",
          summary: "A standalone shader project, separate from the engine, that recreates the 1-bit dithered look of Return of the Obra Dinn.",
          tags: ["Dithering", "GLSL"],
          media: [{ type: "video", src: "assets/hawthorne/dither.mp4", poster: "assets/hawthorne/dither.jpg", caption: "1-bit dithering", loop: true }],
        },
      ],
    },
    {
      id: "laureleye",
      name: "LaurelEye Engine",
      short: "LaurelEye",
      tagline: "A cross-platform, modular ECS-based C++ engine with a deferred PBR renderer, Lua scripting and the games built on top of it.",
      period: "Aug 2025 – Mar 2026",
      role: "Team engine · rendering, scripting & core systems",
      stack: ["C++", "OpenGL", "Lua", "CMake / vcpkg", "Windows & Linux"],
      repo: "",
      hero: { type: "video", src: "assets/laureleye/hero.mp4", poster: "assets/laureleye/hero.jpg", caption: "LaurelEye overview" },
      summary:
        "LaurelEye is the engine behind Bounce Back. I worked on rendering, scripting, core math, the framerate controller and simulation loop, entity VQS transforms, logging and the build and deployment pipeline.",
      features: [
        {
          id: "deferred",
          title: "Deferred PBR rendering",
          summary: "A deferred pipeline that writes surface data to a G-buffer and resolves physically based lighting in a separate pass.",
          tags: ["Deferred", "PBR", "OpenGL"],
          media: [
            { type: "video", src: "assets/laureleye/deferred.mp4", poster: "assets/laureleye/deferred.jpg", caption: "Deferred lighting" },
            { type: "image", src: "assets/laureleye/gbuffer.jpg", caption: "G-buffer breakdown" },
            { type: "image", src: "assets/laureleye/pbr-materials.jpg", caption: "PBR material sweep" },
          ],
        },
        {
          id: "gpu-resources",
          title: "GPU resource abstractions",
          summary: "Engine-side wrappers for buffers, textures, shaders and render targets so gameplay and tools code never touch raw GL state.",
          tags: ["Architecture", "OpenGL"],
          media: [{ type: "image", src: "assets/laureleye/resources.jpg", caption: "Resource API" }],
        },
        {
          id: "profiling",
          title: "GPU profiling with RenderDoc & Nsight",
          summary: "Frame captures and GPU timing used to find and fix rendering bottlenecks.",
          tags: ["RenderDoc", "Nsight", "Performance"],
          media: [{ type: "image", src: "assets/laureleye/renderdoc.jpg", caption: "RenderDoc frame capture" }],
        },
        {
          id: "lagrangian",
          title: "Lagrangian dynamics simulator",
          summary: "A custom physics simulation written in Lua on LaurelEye: Lagrangian dynamics with a Runge–Kutta constraint solver, running about 3,375 point bodies in real time.",
          details: ["Lagrangian dynamics formulation", "RK-integration constraint solver", "~3,375 point bodies in real time"],
          tags: ["Physics", "Lua", "Simulation"],
          media: [
            { type: "video", src: "assets/laureleye/lagrangian.mp4", poster: "assets/laureleye/lagrangian.jpg", caption: "3,375 point bodies" },
          ],
        },
        {
          id: "core",
          title: "Core systems",
          summary: "The engine foundation: Lua scripting bindings, core math, framerate controller and simulation loop, VQS entity transforms, logging and FMOD audio.",
          details: ["Lua scripting", "Framerate controller & simulation loop", "VQS transforms", "Logging & debug macros", "FMOD integration", "CMake/vcpkg build and deployment pipeline"],
          tags: ["ECS", "Lua", "Build"],
          media: [{ type: "image", src: "assets/laureleye/editor.jpg", caption: "Engine in use" }],
        },
      ],
    },
  ],

  /* ---------------- GAMES ---------------- */
  games: [
    {
      id: "bounce-back",
      title: "Bounce Back",
      tagline: "A third-person physics shooter where every shot ricochets — and kicks you back.",
      period: "Jan – Mar 2026",
      role: "Tech director / developer",
      team: "",
      engine: "LaurelEye",
      engineId: "laureleye",
      video: { type: "video", src: "assets/games/bounce-back/trailer.mp4", poster: "assets/games/bounce-back/cover.jpg", caption: "Bounce Back trailer" },
      cover: "assets/games/bounce-back/cover.jpg",
      summary: "Built on LaurelEye. Projectiles bounce off the level toward targets, and each shot pushes the player back, so aiming doubles as movement.",
      contributions: [
        "Player movement controller",
        "Projectile bounce targeting and kickback",
        "Trajectory and kickback-range visualization",
        "Aim-triggered slow motion",
        "Over-the-shoulder camera with obstacle avoidance",
      ],
      images: [
        { type: "image", src: "assets/games/bounce-back/1.jpg", caption: "Trajectory preview" },
        { type: "image", src: "assets/games/bounce-back/2.jpg", caption: "Slow-motion aim" },
        { type: "image", src: "assets/games/bounce-back/3.jpg", caption: "Over-the-shoulder camera" },
        { type: "image", src: "assets/games/bounce-back/4.jpg", caption: "" },
      ],
      links: [],
    },
  ],
};
