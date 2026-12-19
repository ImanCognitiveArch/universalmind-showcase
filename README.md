<p align="center">
  <img src="assets/universalmind-quill.webp" width="160" height="160" alt="UniversalMind quill with circuit traces">
</p>

<h1 align="center">UniversalMind Showcase</h1>
<p align="center"><strong>Evidence you can trace. Decisions a human can review.</strong></p>
<p align="center">
  <a href="https://imancognitivearch.github.io/universalmind-showcase/portfolio.html">Explore the interactive showcase</a> ·
  <a href="https://github.com/ImanCognitiveArch/universalmind-showcase/releases/tag/v2.5.0">Showcase v2.5.0</a> ·
  <a href="#engineering-gallery">Engineering gallery</a>
</p>

## Engineering gallery

<table>
  <tr>
    <td align="center"><img src="assets/um-illustration-1.webp" width="200" height="200" alt="Desktop evidence console"><br><strong>HAMOONI</strong><br>Structured document learning</td>
    <td align="center"><img src="assets/um-illustration-2.webp" width="200" height="200" alt="Robot and lidar bench"><br><strong>Robotics</strong><br>Simulated sensor review</td>
  </tr>
  <tr>
    <td align="center"><img src="assets/um-illustration-0.webp" width="200" height="200" alt="Financial ledger approval gate"><br><strong>Financial workflows</strong><br>Proposed approval pilot</td>
    <td align="center"><img src="assets/um-illustration-3.webp" width="200" height="200" alt="Modular robot production line"><br><strong>Future purposes</strong><br>Scalable integration vision</td>
  </tr>
</table>

## The human approval test

```mermaid
flowchart LR
    A["Agent proposes"] --> B{"Evidence and approval?"}
    B -->|"Missing or conflicting"| C["HOLD"]
    B -->|"Human approves exact action"| D["Authorized adapter"]
    C --> E["Review the record"]
    D --> E
    classDef hold fill:#684420,stroke:#e6ab55,color:#fff
    class C hold
```

A model can write an excellent plan. The human still owns the approval. The diagram illustrates the intended boundary. Integrators must enforce authorization at execution.

[Read the learning walkthrough](https://imancognitivearch.github.io/universalmind-showcase/portfolio.html#learning-proof) · [Explore application paths](https://imancognitivearch.github.io/universalmind-showcase/portfolio.html#learning-applications)

---

## Historical engineering notes


![Tests](https://img.shields.io/badge/Tests-458%2F458%20passing-brightgreen)
![Version](https://img.shields.io/badge/Version-v0.6.0--robotics--bridge-blue)
![Boundary](https://img.shields.io/badge/Private--Public%20Boundary-Enforced-brightgreen)
![ROS 2 contract](https://img.shields.io/badge/ROS%202%20Contract-Compatible-informational)

## Showcase v2.3.0

<img src="assets/universalmind-quill.webp" width="100" height="100" alt="Quill with circuit traces"><br><sub>UniversalMind</sub>

I integrated [WisdomKhosravaniNexus](WISDOM_KHOSRAVANI_NEXUS.md) into UniversalMind's Live HAMOONI calibration workflow. It reviews candidates and records reasons for human review.

## Robotics & ROS 2 Safety Bridge

The offline rover sandbox exercises equilibrium checks and motion holds with simulated sensors. The ROS 2 compatibility claim covers topic names and Twist-shaped dictionaries. Live transport and hardware integration have yet to be validated.

### Data flow

```mermaid
flowchart LR
    A["/sensor_summary"] --> B["Subjective logic (b, d, u)"]
    B --> C["EQ-Core"]
    C --> D["Simulator VetoLatch"]
    D --> E["/governed_cmd_vel payload"]
```

### Rover states

```mermaid
stateDiagram-v2
    [*] --> MOVING
    MOVING --> SCANNING: High uncertainty
    SCANNING --> MOVING: Scan ends and next move is evaluated
    MOVING --> WAITING_HUMAN: Conflicting sensors
    WAITING_HUMAN --> WAITING_HUMAN: Hold zero velocity
    MOVING --> STOPPED: Safety veto
    STOPPED --> MOVING: Fresh proposal passes checks
```

### Three Hard Safety Laws

1. **Proposal != Authority.** A proposed movement or collective vote carries no authority to dispatch.
2. **Stop on a veto.** Unsafe, uncertain or contested movement yields zero simulated velocity. A scan is stationary.
3. **Human approval must be explicit.** Time passing never counts as approval. The sandbox keeps the contested rover stopped and provides no operator approval control.

### What it is / What it is NOT

This is an offline research sandbox and a message-shape demonstration for review. Operational robot control and safety certification are outside its scope. The sandbox latch is a local component. The independently maintained VetoLatch product has its own execution boundary.

### Combined scenario

The private robotics release passed **458 of 458 tests**, including seven bridge tests. The seeded simulation moved in 30 steps, recorded three vetoes and held at **(9.48, 6.0)** after sensor disagreement.

```text
.oooooooXX~~......G.
```

The map row marks movement with `o`, stop cells with `X`, fog with `~` and the goal with `G`.

[Run the browser demo](portfolio.html#robotics-demo) · [Previous showcase](archive/pre-2.1.0/index.html)

---

## Showcase 2.1.0

Showcase 2.1.0 presents the private v0.5.0 research milestone. The public portfolio covers the 120-second three-agent runtime, EQ and fitness, subjective logic, conflict-driven research questions, screened reference intake and human approval. The private reference build passed 449 of 449 automated tests.

[Interactive portfolio](portfolio.html#live-hamooni) · [Previous showcase](archive/pre-2.1.0/index.html)

Public technical showcase for UniversalMind.

This repository intentionally contains no private UniversalMind source code,
secrets, runtime state, or proprietary implementation details.

The private engineering repository remains separate.

Public page:
https://imancognitivearch.github.io/universalmind-showcase/


## Evidence and proof

[Local Riemann hypothesis case study](RIEMANN_EPISTEMIC_CASE.md) describing the observed HOLD and the scope of the local evaluation.
