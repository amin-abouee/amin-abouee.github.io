// apex-solver project content and benchmark data.
// Source: apex-solver README + doc/performance.md (benchmarks measured on 1.7.0,
// 2026-12-03 on Mac mini M4).

export const apexSolver = {
  title: "apex solver",
  version: "1.7.0",
  tagline:
    "A high-performance Rust library for nonlinear least-squares optimization in SLAM & Computer Vision.",
  overview: [
    "Apex Solver is a high-performance nonlinear least-squares optimization library for computer vision and robotics — bundle adjustment, SLAM, pose-graph optimization and sensor fusion. It provides manifold-aware optimization over Lie groups, three optimizers (Levenberg-Marquardt, Gauss-Newton, Dog Leg) behind a unified interface, sparse and matrix-free Schur-complement linear solvers, and industry-standard I/O (G2O, TORO, BAL) through its apex-io companion crate.",
    "The problem lives in a slot-map arena: variables and factors are addressed by stable, generational VarKey/FactorKey handles — O(1) access with no hashing or per-key allocation on the hot path. Manifold parameters stay in contiguous storage handed to faer as zero-copy views, a persistent symbolic factorization is built once and reused every iteration, and assembly runs lock-free parallel over disjoint buffers (rayon). The per-iteration hot path is allocation- and copy-free.",
  ],
  links: [
    { label: "Source", href: "https://github.com/amin-abouee/apex-solver" },
    {
      label: "Benchmark cookbook",
      href: "https://amin-abouee.github.io/apex-solver/",
    },
    { label: "crates.io", href: "https://crates.io/crates/apex-solver" },
    { label: "docs.rs", href: "https://docs.rs/apex-solver" },
  ],
  features: [
    {
      title: "Broad factor library (~60 factors)",
      detail:
        "IMU (SE₂(3)/SGal(3) preintegration, estimated gravity and scale), visual (projection, stereo, inverse-depth and inverse-range, essential matrix, Sampson essential, bearing reprojection, smart projection, photometric), LiDAR (point/point, point-to-plane, scan-to-map, multi-frame planes, GICP, LOAM edge, submap fields), GNSS & navigation (including Doppler state), range & bearing, motion models and marginalization.",
    },
    {
      title: "Capability-generic factors",
      detail:
        "Visual, epipolar, navigation, motion and calibration factors take capability traits (HasRotation, HasTranslation3, ActsOnPoints3, RigidPose, HasVelocity, Position3, Velocity3) and work across SO3, SE3, SE23, Sim3 and SGal3, with SE3/SO3/Rn defaults.",
    },
    {
      title: "Sliding-window & fixed-lag estimation",
      detail:
        "Marginalizer turns dropped states into an exact Gaussian prior (MarginalPriorFactor), first-estimate Jacobians keep it consistent, AggregateFactor compresses factors into their normal equations, and Problem removes variables and blocks — the windowed-smoother building blocks.",
    },
    {
      title: "Noise models",
      detail:
        "Per-residual-block measurement uncertainty (Null / Diagonal / Dense), whitened upstream of the robust-loss corrector; IMU and inverse-range factors whiten internally and reject double whitening.",
    },
    {
      title: "Slot-map problem structure",
      detail:
        "Generational VarKey/FactorKey handles in a slotmap arena — O(1) access with no hashing, cache-friendly iteration, stale keys can never alias reused slots.",
    },
    {
      title: "Manifold-aware Lie groups",
      detail:
        "SE(2), SE(3), SO(2), SO(3), SE₂(3), SGal(3), Sim(3) and Rⁿ from apex-manifolds, all with analytic Jacobians and capability traits for compile-time checks.",
    },
    {
      title: "Bundle adjustment with intrinsics",
      detail:
        "Simultaneous optimization of camera poses, 3D landmarks and camera intrinsics (12 camera models via apex-sensor-models, including Project Aria fisheye).",
    },
    {
      title: "Explicit & implicit Schur solvers",
      detail:
        "Matrix-free PCG (ImplicitSparseSchur, Schur-Jacobi preconditioner, η = 1e-2) for 10,000+ camera problems alongside explicit sparse/dense reduced solves.",
    },
    {
      title: "15 robust loss functions",
      detail:
        "Huber, Cauchy, Tukey, Welsch, Barron, Geman-McClure, Lp-norm and more — with Levenberg-Marquardt, Gauss-Newton and Dog Leg optimizers.",
    },
    {
      title: "Ecosystem & visualization",
      detail:
        "G2O / TORO / BAL I/O via apex-io, covariance estimation for uncertainty quantification, zero-overhead Rerun visualization observers (feature-gated), and the companion crates (apex-manifolds, apex-sensor-models, apex-io) re-exported at the root.",
    },
  ],
  meta: {
    hardware: "Apple Mac mini M4 (10 cores), 32 GB RAM, macOS",
    build: "Rust 1.100.1 release (opt-level=3, LTO); C++ -O3 -DNDEBUG -march=native, Eigen 5.0.1",
    versions:
      "apex-solver 1.7.0 · Ceres 2.2.0 · GTSAM 4.3.0 · g2o 20241228 · factrs 0.3.0 · tiny-solver 0.19.0",
    measured:
      "2026-12-03 · 5 runs per pose-graph dataset, 3 per bundle-adjustment dataset",
    method:
      "Mean ± std over independent runs; timing covers the optimize() call only (setup and metric computation excluded). Pose graphs are scored by the information-weighted χ² and reduced χ²ν = χ² / (d·(m − n + 1)); bundle adjustment reports Huber-robustified and unweighted L2 reprojection RMSE, computed by the harness for every solver. Bundle adjustment uses a 10-minute timeout.",
  },
  observations: [
    "Once every solver minimizes the same Ω-weighted objective, apex, GTSAM, factrs and tiny-solver 0.19 agree to 4–7 digits on the well-conditioned graphs (M3500, city10000, ring, sphere2500, parking-garage, cubicle); the remaining gaps are on mit and torus3D, where some solvers stop in a different basin.",
    "apex is the fastest Rust solver on all four 3D datasets — sphere2500 (239 ms vs 391 ms factrs, 542 ms tiny-solver), parking-garage, torus3D and cubicle (2.80 s vs 5.92 s GTSAM, 2.1×) — and matches GTSAM on city10000 (187 ms vs 183 ms).",
    "On mit, apex reaches a lower χ² than GTSAM (770.28 vs 770.56) in 29.6 ms; g2o continues down to 594.46 after all 100 iterations, while Ceres hits its 101-step cap at 5.54e7.",
    "Bundle adjustment: apex (Implicit) reaches the lowest Huber-RMSE on Trafalgar, Dubrovnik and Venice — 0.684 px on Venice, where GTSAM times out — while Ceres edges it on Ladybug (0.8752 vs 0.8830) and is 4.5× faster there.",
    "Explicit Schur is 2.2–2.7× faster than implicit at 257–356 cameras; implicit wins above ~1,700 cameras (Ladybug 29.5 vs 56.3 s, Venice 336.6 vs 425.1 s). Three BAL files contain degenerate cameras (f ≈ 1e9–1e11), which is why parameter_tolerance = 0.",
  ],
  images: "/apex-solver.jpg",
};

// ---------- Benchmark data (doc/performance.md, apex-solver 1.7.0) ----------

export type PoseRow = {
  solver: string;
  cost: string;
  costPer: string;
  time: string;
  timeVal: number | null;
  iters: string;
  bestCost?: boolean;
  bestTime?: boolean;
};

export type PoseDataset = { dataset: string; info: string; rows: PoseRow[] };

export const poseGraphSe2: PoseDataset[] = [
  {
    dataset: "M3500",
    info: "3500 poses · 5453 edges",
    rows: [
      { solver: "apex-solver", cost: "1.3791e+02", costPer: "2.353e-02", time: "53.6 ± 42.3", timeVal: 53.6, iters: "6", bestCost: true },
      { solver: "factrs", cost: "1.3791e+02", costPer: "2.353e-02", time: "57.3 ± 1.8", timeVal: 57.3, iters: "–", bestCost: true },
      { solver: "tiny-solver", cost: "1.3791e+02", costPer: "2.353e-02", time: "201.5 ± 8.5", timeVal: 201.5, iters: "27", bestCost: true },
      { solver: "Ceres", cost: "1.3816e+02", costPer: "2.357e-02", time: "111.6 ± 0.6", timeVal: 111.6, iters: "21" },
      { solver: "GTSAM", cost: "1.3791e+02", costPer: "2.353e-02", time: "43.0 ± 3.0", timeVal: 43.0, iters: "5", bestCost: true, bestTime: true },
      { solver: "g2o", cost: "1.3791e+02", costPer: "2.353e-02", time: "158.0 ± 2.7", timeVal: 158.0, iters: "35", bestCost: true },
    ],
  },
  {
    dataset: "mit",
    info: "808 poses · 827 edges",
    rows: [
      { solver: "apex-solver", cost: "7.7028e+02", costPer: "1.284e+01", time: "29.6 ± 28.9", timeVal: 29.6, iters: "14" },
      { solver: "factrs", cost: "3.6580e+03", costPer: "6.097e+01", time: "18.4 ± 0.8", timeVal: 18.4, iters: "–", bestTime: true },
      { solver: "tiny-solver", cost: "7.7024e+02", costPer: "1.284e+01", time: "76.8 ± 0.9", timeVal: 76.8, iters: "70" },
      { solver: "Ceres", cost: "5.5387e+07", costPer: "9.231e+05", time: "50.2 ± 0.4", timeVal: 50.2, iters: "101" },
      { solver: "GTSAM", cost: "7.7056e+02", costPer: "1.284e+01", time: "23.8 ± 0.8", timeVal: 23.8, iters: "12" },
      { solver: "g2o", cost: "5.9446e+02", costPer: "9.908e+00", time: "36.3 ± 0.7", timeVal: 36.3, iters: "100", bestCost: true },
    ],
  },
  {
    dataset: "city10000",
    info: "10000 poses · 20687 edges",
    rows: [
      { solver: "apex-solver", cost: "5.1199e+02", costPer: "1.597e-02", time: "186.7 ± 3.4", timeVal: 186.7, iters: "6", bestCost: true },
      { solver: "factrs", cost: "5.1199e+02", costPer: "1.597e-02", time: "295.7 ± 7.9", timeVal: 295.7, iters: "–", bestCost: true },
      { solver: "tiny-solver", cost: "5.1199e+02", costPer: "1.597e-02", time: "420.4 ± 44.4", timeVal: 420.4, iters: "11", bestCost: true },
      { solver: "Ceres", cost: "5.1255e+02", costPer: "1.599e-02", time: "118.4 ± 1.1", timeVal: 118.4, iters: "6", bestTime: true },
      { solver: "GTSAM", cost: "5.1199e+02", costPer: "1.597e-02", time: "183.4 ± 22.5", timeVal: 183.4, iters: "6", bestCost: true },
      { solver: "g2o", cost: "3.2155e+04", costPer: "1.003e+00", time: "4552.4 ± 36.4", timeVal: 4552.4, iters: "100" },
    ],
  },
  {
    dataset: "ring",
    info: "434 poses · 459 edges",
    rows: [
      { solver: "apex-solver", cost: "1.1163e+01", costPer: "1.431e-01", time: "5.7 ± 0.6", timeVal: 5.7, iters: "8", bestCost: true },
      { solver: "factrs", cost: "1.1163e+01", costPer: "1.431e-01", time: "4.1 ± 0.2", timeVal: 4.1, iters: "–", bestCost: true, bestTime: true },
      { solver: "tiny-solver", cost: "1.1163e+01", costPer: "1.431e-01", time: "13.9 ± 1.2", timeVal: 13.9, iters: "20", bestCost: true },
      { solver: "Ceres", cost: "1.1190e+01", costPer: "1.435e-01", time: "4.5 ± 0.0", timeVal: 4.5, iters: "15" },
      { solver: "GTSAM", cost: "1.1163e+01", costPer: "1.431e-01", time: "7.2 ± 0.8", timeVal: 7.2, iters: "4", bestCost: true },
      { solver: "g2o", cost: "1.1163e+01", costPer: "1.431e-01", time: "7.5 ± 0.2", timeVal: 7.5, iters: "36", bestCost: true },
    ],
  },
];

export const poseGraphSe3: PoseDataset[] = [
  {
    dataset: "sphere2500",
    info: "2500 poses · 4949 edges",
    rows: [
      { solver: "apex-solver", cost: "1.3514e+03", costPer: "9.193e-02", time: "238.7 ± 5.0", timeVal: 238.7, iters: "6", bestCost: true },
      { solver: "factrs", cost: "1.3514e+03", costPer: "9.193e-02", time: "391.3 ± 9.1", timeVal: 391.3, iters: "–", bestCost: true },
      { solver: "tiny-solver", cost: "1.3514e+03", costPer: "9.193e-02", time: "542.4 ± 25.6", timeVal: 542.4, iters: "14", bestCost: true },
      { solver: "Ceres", cost: "1.3529e+03", costPer: "9.204e-02", time: "157.0 ± 2.4", timeVal: 157.0, iters: "11" },
      { solver: "GTSAM", cost: "1.3514e+03", costPer: "9.193e-02", time: "89.2 ± 5.6", timeVal: 89.2, iters: "5", bestCost: true, bestTime: true },
      { solver: "g2o", cost: "1.5814e+03", costPer: "1.076e-01", time: "4209.2 ± 119.6", timeVal: 4209.2, iters: "26" },
    ],
  },
  {
    dataset: "parking-garage",
    info: "1661 poses · 6275 edges",
    rows: [
      { solver: "apex-solver", cost: "1.2694e+00", costPer: "4.584e-05", time: "82.2 ± 10.2", timeVal: 82.2, iters: "4" },
      { solver: "factrs", cost: "1.2684e+00", costPer: "4.581e-05", time: "243.3 ± 4.0", timeVal: 243.3, iters: "–", bestCost: true },
      { solver: "tiny-solver", cost: "1.2684e+00", costPer: "4.581e-05", time: "462.7 ± 51.7", timeVal: 462.7, iters: "18", bestCost: true },
      { solver: "Ceres", cost: "1.2703e+00", costPer: "4.588e-05", time: "59.6 ± 1.2", timeVal: 59.6, iters: "6" },
      { solver: "GTSAM", cost: "1.2688e+00", costPer: "4.582e-05", time: "26.5 ± 1.3", timeVal: 26.5, iters: "3", bestTime: true },
      { solver: "g2o", cost: "1.2854e+00", costPer: "4.642e-05", time: "481.5 ± 16.1", timeVal: 481.5, iters: "41" },
    ],
  },
  {
    dataset: "torus3D",
    info: "5000 poses · 9048 edges",
    rows: [
      { solver: "apex-solver", cost: "6.0405e+04", costPer: "2.486e+00", time: "1019.4 ± 52.5", timeVal: 1019.4, iters: "15" },
      { solver: "factrs", cost: "5.9901e+04", costPer: "2.466e+00", time: "12075.1 ± 396.9", timeVal: 12075.1, iters: "– (cap)" },
      { solver: "tiny-solver", cost: "5.9909e+04", costPer: "2.466e+00", time: "4584.2 ± 214.4", timeVal: 4584.2, iters: "64" },
      { solver: "Ceres", cost: "6.0270e+04", costPer: "2.481e+00", time: "421.6 ± 16.1", timeVal: 421.6, iters: "14", bestTime: true },
      { solver: "GTSAM", cost: "6.0408e+04", costPer: "2.487e+00", time: "688.9 ± 34.7", timeVal: 688.9, iters: "14" },
      { solver: "g2o", cost: "4.6411e+04", costPer: "1.910e+00", time: "26662.7 ± 512.4", timeVal: 26662.7, iters: "100", bestCost: true },
    ],
  },
  {
    dataset: "cubicle",
    info: "5750 poses · 16869 edges",
    rows: [
      { solver: "apex-solver", cost: "2.7456e+03", costPer: "4.115e-02", time: "2804.2 ± 142.2", timeVal: 2804.2, iters: "41", bestCost: true },
      { solver: "factrs", cost: "2.7456e+03", costPer: "4.115e-02", time: "16139.1 ± 522.1", timeVal: 16139.1, iters: "–", bestCost: true },
      { solver: "tiny-solver", cost: "2.7456e+03", costPer: "4.115e-02", time: "3407.5 ± 106.8", timeVal: 3407.5, iters: "36", bestCost: true },
      { solver: "Ceres", cost: "2.7469e+03", costPer: "4.117e-02", time: "1195.0 ± 13.8", timeVal: 1195.0, iters: "32", bestTime: true },
      { solver: "GTSAM", cost: "2.7456e+03", costPer: "4.115e-02", time: "5922.0 ± 156.3", timeVal: 5922.0, iters: "38", bestCost: true },
      { solver: "g2o", cost: "2.8470e+03", costPer: "4.267e-02", time: "9841.4 ± 124.8", timeVal: 9841.4, iters: "45" },
    ],
  },
];

export type BaRow = {
  solver: string;
  rmse: string;
  rmseVal: number | null;
  l2: string;
  time: string;
  timeVal: number | null;
  iters: string;
  bestRmse?: boolean;
  bestTime?: boolean;
};

export type BaDataset = { dataset: string; info: string; rows: BaRow[] };

export const bundleAdjustment: BaDataset[] = [
  {
    dataset: "Ladybug",
    info: "1,723 cameras · 156,502 landmarks · 678,718 observations",
    rows: [
      { solver: "apex-solver (Implicit)", rmse: "0.8830", rmseVal: 0.883, l2: "6.5584", time: "29.5 ± 0.9", timeVal: 29.5, iters: "21" },
      { solver: "apex-solver (Explicit)", rmse: "0.9142", rmseVal: 0.9142, l2: "28.6773", time: "56.3 ± 1.5", timeVal: 56.3, iters: "21" },
      { solver: "Ceres (iterative_schur)", rmse: "0.8752", rmseVal: 0.8752, l2: "1.1721", time: "6.6 ± 0.4", timeVal: 6.6, iters: "21", bestRmse: true, bestTime: true },
      { solver: "GTSAM", rmse: "0.9013", rmseVal: 0.9013, l2: "1.2013", time: "97.1 ± 0.6", timeVal: 97.1, iters: "16" },
      { solver: "g2o", rmse: "2.6231", rmseVal: 2.6231, l2: "13.5074", time: "150.9 ± 0.2", timeVal: 150.9, iters: "20" },
    ],
  },
  {
    dataset: "Trafalgar",
    info: "257 cameras · 65,132 landmarks · 225,911 observations",
    rows: [
      { solver: "apex-solver (Implicit)", rmse: "0.7732", rmseVal: 0.7732, l2: "1.0139", time: "12.6 ± 0.0", timeVal: 12.6, iters: "21" },
      { solver: "apex-solver (Explicit)", rmse: "0.7720", rmseVal: 0.772, l2: "1.0171", time: "4.6 ± 0.0", timeVal: 4.6, iters: "21", bestRmse: true, bestTime: true },
      { solver: "Ceres (iterative_schur)", rmse: "0.8411", rmseVal: 0.8411, l2: "1.3150", time: "9.1 ± 1.1", timeVal: 9.1, iters: "21" },
      { solver: "GTSAM", rmse: "0.8832", rmseVal: 0.8832, l2: "1.5081", time: "8.7 ± 0.1", timeVal: 8.7, iters: "20" },
      { solver: "g2o", rmse: "2.5303", rmseVal: 2.5303, l2: "8.1506", time: "19.3 ± 0.1", timeVal: 19.3, iters: "20" },
    ],
  },
  {
    dataset: "Dubrovnik",
    info: "356 cameras · 226,730 landmarks · 1,255,268 observations",
    rows: [
      { solver: "apex-solver (Implicit)", rmse: "0.7434", rmseVal: 0.7434, l2: "0.9267", time: "84.3 ± 1.2", timeVal: 84.3, iters: "21", bestRmse: true },
      { solver: "apex-solver (Explicit)", rmse: "0.7441", rmseVal: 0.7441, l2: "0.9285", time: "39.1 ± 0.2", timeVal: 39.1, iters: "21" },
      { solver: "Ceres (iterative_schur)", rmse: "0.7755", rmseVal: 0.7755, l2: "1.0013", time: "51.1 ± 6.3", timeVal: 51.1, iters: "21" },
      { solver: "GTSAM", rmse: "0.7758", rmseVal: 0.7758, l2: "1.0024", time: "42.9 ± 0.2", timeVal: 42.9, iters: "20" },
      { solver: "g2o", rmse: "3.8402", rmseVal: 3.8402, l2: "12.1678", time: "34.9 ± 0.1", timeVal: 34.9, iters: "20", bestTime: true },
    ],
  },
  {
    dataset: "Venice",
    info: "1,778 cameras · 993,923 landmarks · 5,001,946 observations",
    rows: [
      { solver: "apex-solver (Implicit)", rmse: "0.6840", rmseVal: 0.684, l2: "0.8499", time: "336.6 ± 0.4", timeVal: 336.6, iters: "21", bestRmse: true },
      { solver: "apex-solver (Explicit)", rmse: "0.6844", rmseVal: 0.6844, l2: "0.8490", time: "425.1 ± 24.0", timeVal: 425.1, iters: "21" },
      { solver: "Ceres (iterative_schur)", rmse: "0.6925", rmseVal: 0.6925, l2: "0.8580", time: "84.1 ± 2.0", timeVal: 84.1, iters: "21", bestTime: true },
      { solver: "GTSAM", rmse: "TIMEOUT", rmseVal: null, l2: "TIMEOUT", time: "TIMEOUT", timeVal: null, iters: "–" },
      { solver: "g2o", rmse: "3.2330", rmseVal: 3.233, l2: "10.1261", time: "252.6 ± 5.6", timeVal: 252.6, iters: "20" },
    ],
  },
];

export type SchurRow = {
  config: string;
  rmse: string;
  time: string;
  timeVal: number | null;
  iters: string;
  rel: string;
  fastest?: boolean;
};

export type SchurDataset = { dataset: string; rows: SchurRow[] };

// Historical 1.5.0 sweep (parameter_tolerance = 1e-8), kept for reference;
// superseded by the 1.7.0 bundle-adjustment runs above.
export const schurComparison: SchurDataset[] = [
  {
    dataset: "Ladybug",
    rows: [
      { config: "ExplicitSparseSchur / Sparse", rmse: "0.874205", time: "64.56 ± 0.19", timeVal: 64.56, iters: "21", rel: "1.00×" },
      { config: "ExplicitSparseSchur / Chunked", rmse: "0.874205", time: "91.35 ± 0.72", timeVal: 91.35, iters: "21", rel: "1.42×" },
      { config: "ExplicitSparseSchur / Iterative", rmse: "0.874795", time: "32.31 ± 1.07", timeVal: 32.31, iters: "21", rel: "0.50×" },
      { config: "ImplicitSparseSchur", rmse: "0.874681", time: "19.59 ± 0.74", timeVal: 19.59, iters: "21", rel: "0.30×", fastest: true },
    ],
  },
  {
    dataset: "Trafalgar",
    rows: [
      { config: "ExplicitSparseSchur / Sparse", rmse: "0.779496", time: "3.28 ± 0.07", timeVal: 3.28, iters: "11", rel: "1.00×", fastest: true },
      { config: "ExplicitSparseSchur / Chunked", rmse: "0.779496", time: "6.07 ± 0.04", timeVal: 6.07, iters: "11", rel: "1.85×" },
      { config: "ExplicitSparseSchur / Iterative", rmse: "0.770103", time: "7.04 ± 0.14", timeVal: 7.04, iters: "21", rel: "2.15×" },
      { config: "ImplicitSparseSchur", rmse: "0.772831", time: "13.36 ± 0.18", timeVal: 13.36, iters: "21", rel: "4.07×" },
    ],
  },
  {
    dataset: "Dubrovnik",
    rows: [
      { config: "ExplicitSparseSchur / Sparse", rmse: "0.743998", time: "25.36 ± 0.44", timeVal: 25.36, iters: "10", rel: "1.00×", fastest: true },
      { config: "ExplicitSparseSchur / Chunked", rmse: "0.743998", time: "52.20 ± 0.92", timeVal: 52.2, iters: "10", rel: "2.06×" },
      { config: "ExplicitSparseSchur / Iterative", rmse: "0.743206", time: "54.32 ± 1.58", timeVal: 54.32, iters: "21", rel: "2.14×" },
      { config: "ImplicitSparseSchur", rmse: "0.743193", time: "87.37 ± 1.91", timeVal: 87.37, iters: "21", rel: "3.44×" },
    ],
  },
  {
    dataset: "Venice",
    rows: [
      { config: "ExplicitSparseSchur / Sparse", rmse: "0.736946", time: "54.89 ± 3.37", timeVal: 54.89, iters: "2", rel: "1.00×" },
      { config: "ExplicitSparseSchur / Chunked", rmse: "0.736946", time: "64.06 ± 1.30", timeVal: 64.06, iters: "2", rel: "1.17×" },
      { config: "ExplicitSparseSchur / Iterative", rmse: "0.745048", time: "43.91 ± 1.32", timeVal: 43.91, iters: "2", rel: "0.80×" },
      { config: "ImplicitSparseSchur", rmse: "0.745052", time: "15.90 ± 0.07", timeVal: 15.9, iters: "2", rel: "0.29×", fastest: true },
    ],
  },
];
