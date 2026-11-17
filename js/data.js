/*
  ALL SITE CONTENT LIVES HERE.
  ------------------------------------------------------------------
  Media entries:
    { type: "image", src: "assets/...jpg", caption: "..." }
    { type: "video", src: "assets/...mp4", poster: "assets/...jpg", caption: "...", loop: true }
    { youtube: "VIDEO_ID", caption: "..." }        // embeds YouTube instead of a local file
  Any file that doesn't exist yet shows a placeholder tile with its expected path,
  so you can drop files into /assets and they appear automatically.
  "loop: true" makes a short clip autoplay silently on loop (good for feature GIF-style clips).
*/
window.PORTFOLIO = {
  profile: {
    name: "Anish Murthy",
    role: "Graphics & engine programmer",
    intro:
      "I build renderers, engine systems and the games that run on them — currently a real-time Vulkan path tracer and LaurelEye, an ECS-based C++ engine.",
    location: "Redmond, WA",
    email: "anish.murthy.dev@gmail.com",
    resume: "assets/Anish_Murthy_Resume.pdf",
    links: [
      // { label: "GitHub", url: "https://github.com/your-handle" },
      // { label: "LinkedIn", url: "https://www.linkedin.com/in/your-handle" },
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
      hero: { type: "video", src: "assets/vulkan/hero.mp4", poster: "assets/vulkan/hero.jpg", caption: "Path tracer overview" },
      summary:
        "The renderer runs two paths over the same scene: a PBR scanline rasterizer for fast previews and a path tracer that resolves full light transport, converging over frames through accumulation with history tracking.",
      features: [
        {
          id: "path-tracing",
          title: "Explicit light-transport path tracing",
          summary: "Physically based path tracing that solves light transport explicitly rather than approximating it.",
          details: [
            "Describe how paths are generated, how lights are sampled, and how bounces terminate.",
            "Mention the BRDF model and any importance sampling you implemented.",
          ],
          tags: ["Path tracing", "Monte Carlo", "PBR"],
          media: [
            { type: "video", src: "assets/vulkan/path-tracing.mp4", poster: "assets/vulkan/path-tracing.jpg", caption: "Converging path-traced frame" },
            { type: "image", src: "assets/vulkan/path-tracing-1.jpg", caption: "Indirect lighting" },
            { type: "image", src: "assets/vulkan/path-tracing-2.jpg", caption: "Soft shadows from area lights" },
          ],
        },
        {
          id: "rt-shaders",
          title: "Custom ray generation, intersection & shading shaders",
          summary: "Hand-written ray generation, intersection and shading stages instead of relying on a library pipeline.",
          details: [
            "Explain the shader stages and how data flows between them.",
            "Call out any acceleration-structure or traversal work.",
          ],
          tags: ["Shaders", "Ray tracing"],
          media: [
            { type: "image", src: "assets/vulkan/shaders-1.jpg", caption: "Shader stage debug view" },
            { type: "image", src: "assets/vulkan/shaders-2.jpg", caption: "Intersection visualization" },
          ],
        },
        {
          id: "accumulation",
          title: "Temporal accumulation & history tracking",
          summary: "Samples accumulate across frames, with history tracking so the image converges when the camera is still and resets cleanly when it moves.",
          details: [
            "Show a before/after: 1 sample per pixel vs. converged.",
            "Note how history is invalidated on camera or scene changes.",
          ],
          tags: ["Accumulation", "Temporal"],
          media: [
            { type: "video", src: "assets/vulkan/accumulation.mp4", caption: "Accumulation converging", loop: true },
            { type: "image", src: "assets/vulkan/accumulation-1spp.jpg", caption: "1 sample per pixel" },
            { type: "image", src: "assets/vulkan/accumulation-converged.jpg", caption: "Converged" },
          ],
        },
        {
          id: "raster",
          title: "PBR scanline rasterizer",
          summary: "A physically based rasterization path over the same scene, for real-time preview and side-by-side comparison with the path tracer.",
          details: ["Compare the raster and path-traced results of the same scene."],
          tags: ["Rasterization", "PBR"],
          media: [
            { type: "image", src: "assets/vulkan/raster-vs-pt.jpg", caption: "Raster vs. path traced" },
          ],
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
        "LaurelEye is the engine behind Bounce Back and other team projects. I worked on rendering, scripting, core math, the framerate controller and simulation loop, entity VQS transforms, logging, FMOD integration and the build and deployment pipeline.",
      features: [
        {
          id: "deferred",
          title: "Deferred PBR rendering",
          summary: "A deferred pipeline that writes surface data to a G-buffer and resolves physically based lighting in a separate pass.",
          details: [
            "Show the G-buffer targets (albedo, normals, material, depth) next to the final frame.",
            "Mention light counts or frame times if you measured them.",
          ],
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
          details: ["Add a short code snippet or diagram of the resource API."],
          tags: ["Architecture", "OpenGL"],
          media: [{ type: "image", src: "assets/laureleye/resources.jpg", caption: "Resource API" }],
        },
        {
          id: "profiling",
          title: "GPU profiling with RenderDoc & Nsight",
          summary: "Frame captures and GPU timing used to find and fix rendering bottlenecks.",
          details: ["Show a capture and what you changed because of it."],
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
    {
      id: "game-two",
      sample: true,
      title: "Second game",
      tagline: "One line on what makes this game interesting to play.",
      period: "2025",
      role: "Your role",
      team: "Team of 6",
      engine: "Engine name",
      video: { type: "video", src: "assets/games/game-two/trailer.mp4", poster: "assets/games/game-two/cover.jpg" },
      cover: "assets/games/game-two/cover.jpg",
      summary: "Two or three sentences on the game and its hook.",
      contributions: ["What you built", "Another system you owned"],
      images: [
        { type: "image", src: "assets/games/game-two/1.jpg" },
        { type: "image", src: "assets/games/game-two/2.jpg" },
        { type: "image", src: "assets/games/game-two/3.jpg" },
      ],
      links: [],
    },
    {
      id: "game-three",
      sample: true,
      title: "Third game",
      tagline: "One line on what makes this game interesting to play.",
      period: "2024",
      role: "Your role",
      team: "Team of 4",
      engine: "Engine name",
      video: { type: "video", src: "assets/games/game-three/trailer.mp4", poster: "assets/games/game-three/cover.jpg" },
      cover: "assets/games/game-three/cover.jpg",
      summary: "Two or three sentences on the game and its hook.",
      contributions: ["What you built", "Another system you owned"],
      images: [
        { type: "image", src: "assets/games/game-three/1.jpg" },
        { type: "image", src: "assets/games/game-three/2.jpg" },
      ],
      links: [],
    },
  ],
};
