# Error correction
43 topics · From the first codes to real hardware, in 7 stages

## Maths you need first, for the whole course
- Maths you need first: arithmetic mod 2 and linear algebra over GF(2) · group theory for the Pauli and Clifford groups · classical coding theory · probability and inference · density matrices and noise channels · graph algorithms · statistical mechanics · homology

## Stage 1, quantum codes
- Concepts: What an error is · Why errors happen · Why an ordinary computer can ignore its errors · NISQ: how far a noisy machine gets · The oldest fix, and the three walls a qubit puts up · One qubit spread over three, and a question about pairs · The error that an ordinary bit does not have · Shor's nine-qubit code · Small errors become whole errors, or none at all · When a code works: two questions, and the distance · A code described by its checks · Clifford gates, and circuits that an ordinary computer can follow · Two ordinary codes in one: CSS codes · Five qubits, and what no code can do · Codes inside codes, and the threshold · Qubits that you stop looking after · More than two levels, and codes that are only nearly right
- Maths you need first: chance · counting choices · logarithms · the state of a qubit as a column · a table acting on a column · one table after another · a table laid on its side · several qubits with labels · a question with two answers · even and odd · rows that say something new · strings of letters · ordinary codes in one table · how many strings have a given share of 1s
- Maths parts: 1 The odds: clean runs, three copies and a drifting arrow · 2 The bit-flip code: spreading, asking, repairing · 3 Phase flips, and Shor's nine-qubit code · 4 Every error is a mix of four · 5 When a code works: the two conditions and the distance · 6 Stabilizers: a code written as rows of letters · 7 Clifford gates: following letters in place of numbers · 8 CSS codes: two ordinary tables make a quantum code · 9 Five qubits, and the limits for every code · 10 Codes inside codes: the threshold · 11 Spare qubits: the Bacon-Shor code · 12 Three levels, and a code that is nearly right

## Stage 2, noise models and simulation
- Concepts: 12 the three noise levels · 13 syndrome extraction, detectors, thresholds and error bars
- Maths: Pauli and depolarizing channels as chances · how a fault spreads through a CNOT · detectors as parities of check results · the detector error model as a list of fault chances · sampling and binomial error bars · logical error per round from logical error per shot · Λ, and reading a threshold off crossing curves

## Stage 3, topological codes and decoders
- Concepts: 14 the toric code and surface codes · 15 the homology view · 16 thresholds as phase transitions · 17 color codes, 3D codes and single-shot correction · 18 decoding as inference · 19 matching decoders · 20 union-find decoders · 21 tensor-network decoders · 22 neural decoders · 23 soft information
- Maths: counting qubits, checks and stored qubits on a grid · chains, boundaries and cycles · the map from the threshold to the random-bond Ising model · color-code counting · most-likely-error against most-likely-class decoding · matching as a shortest-path problem with weights from the error chance · union-find growth and merging · tensor-network contraction as an exact sum over errors · training loss and calibration · weights from soft readout values and erasure flags

## Stage 4, fault tolerance and logical computation
- Concepts: 24 what fault tolerance means · 25 fault-tolerant syndrome measurement · 26 the threshold theorem · 27 transversal gates and the Eastin-Knill theorem · 28 magic states · 29 logic on surface codes · 30 resource estimation · 31 decoding whole logical circuits
- Maths: counting which single faults cause a logical error · error chances with and without flag qubits · the threshold recursion for concatenated codes · the Eastin-Knill argument · 15-to-1 distillation and its output error · lattice surgery as a joint measurement, with the parity algebra · counts of qubits, time, T and Toffoli gates · correlated decoding as one larger graph

## Stage 5, beyond the surface code
- Concepts: 32 quantum LDPC codes · 33 decoders for them · 34 Floquet codes · 35 biased-noise codes · 36 erasure and loss · 37 bosonic codes · 38 leakage
- Maths: parity-check matrices of hypergraph-product and bivariate bicycle codes, with n, k and d worked out · belief propagation message updates and the ordered-statistics step · a Floquet code's measurement schedule and its changing checks · thresholds under biased noise · erasure thresholds and zero-weight edges · coherent states, cat states and the GKP grid · leakage as a third level in the error model

## Stage 6, real hardware and real-time decoding
- Concepts: 39 QEC on each platform · 40 experimental metrics · 41 real-time decoding
- Maths: logical error per cycle, Λ and break-even from experimental counts · post-selection and its acceptance rate · latency against throughput, backlog growth, window sizes

## Stage 7, fields next to QEC and the frontier
- Concepts: 42 error mitigation, dynamical decoupling and decoherence-free subspaces · 43 QEC for communication · the six frontier problems
- Maths: zero-noise extrapolation and probabilistic error cancellation · dynamical decoupling as a noise filter · the yield of entanglement distillation · channel capacity and the hashing bound

## Builds
- Builds: 1 stabilizer toolkit · 2 repetition-code memory in Stim · 3a to 3e toric and surface code thresholds, union-find and neural decoders · 4a to 4d flag qubits, 15-to-1 distillation, lattice surgery, the RSA estimate · 5a to 5c the gross code, erasure, XZZX · 6a and 6b sliding-window decoding and atom loss

## Reading list by stage
