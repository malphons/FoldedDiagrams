/**
 * FoldedDiagrams - Main Application
 * Twisted Groups
 */
import { DIAGRAMS } from './data.js';
import { createDiagramFolding } from './viz/diagram-folding.js';
import { createSuzukiRee } from './viz/suzuki-ree.js';
import { initZooNav } from '../lib/zoo/zoo-nav.js';

initZooNav('Twisted Groups', '#34D399');

let foldingViz, suzukiViz;

function init() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="container">
      <div class="page-intro">
        <span class="symbol">²A_n, ²D_n, ³D₄, ²E₆</span>
        <h1>Twisted Groups</h1>
        <p>Twisted groups arise from symmetries of Dynkin diagrams combined with field automorphisms.
           When a Dynkin diagram has a nontrivial automorphism, "folding" it produces a new diagram —
           and a new family of finite simple groups.</p>
      </div>

      <div class="page-layout">
        <!-- Viz 1: Diagram Folding -->
        <section class="viz-section">
          <div class="viz-section-header">
            <h2>Diagram Automorphism & Folding</h2>
            <span class="label" id="fold-label">D₄ → G₂</span>
          </div>
          <div class="viz-section-body">
            <div class="viz-main" id="folding-viz"></div>
            <div class="viz-sidebar">
              <div>
                <h4>About</h4>
                <p>The Dynkin diagram automorphism maps nodes to nodes, preserving the diagram structure.
                   Nodes in the same orbit merge when folding, creating a new diagram with possibly
                   different bond types.</p>
              </div>
              <div>
                <h4>Steps</h4>
                <p>1. Original diagram<br>2. Highlight orbit colors<br>3. Show automorphism arrows<br>4. Folded result</p>
              </div>
              <div>
                <h4>Folding Table</h4>
                <p class="info-text">
                  A₂ₙ₋₁ → Cₙ (²A)<br>
                  Dₙ₊₁ → Bₙ (²D)<br>
                  D₄ → G₂ (³D₄, triality)<br>
                  E₆ → F₄ (²E₆)
                </p>
              </div>
            </div>
          </div>
          <div class="viz-controls-bar">
            <span class="label">Diagram:</span>
            <div id="diagram-buttons" class="flex gap-sm"></div>
            <button class="btn btn-primary" id="btn-play">&#9654; Play</button>
            <button class="btn" id="btn-step">Step</button>
            <button class="btn" id="btn-reset">Reset</button>
          </div>
        </section>

        <!-- Viz 2: Suzuki & Ree -->
        <section class="viz-section">
          <div class="viz-section-header">
            <h2>Suzuki & Ree Groups</h2>
            <div class="tab-bar" id="sr-tabs"></div>
          </div>
          <div class="viz-section-body">
            <div class="viz-main" id="suzuki-viz"></div>
            <div class="viz-sidebar">
              <div>
                <h4>About</h4>
                <p>The Suzuki groups ²B₂(q) and Ree groups ²G₂(q), ²F₄(q) arise from
                   exceptional diagram automorphisms combined with Frobenius endomorphisms.
                   They exist only for specific prime powers.</p>
              </div>
              <div>
                <h4>Selected Group</h4>
                <div class="info-text" id="sr-info">Click a bar for details</div>
              </div>
            </div>
          </div>
          <div class="viz-controls-bar">
            <span class="label">Click bars to see group details. These groups require fields of characteristic 2 or 3.</span>
          </div>
        </section>
      </div>
    </div>
  `;

  initVisualizations();
  initControls();
}

function initVisualizations() {
  foldingViz = createDiagramFolding(document.getElementById('folding-viz'), 'D4');
  suzukiViz = createSuzukiRee(document.getElementById('suzuki-viz'), document.getElementById('sr-info'));
}

function initControls() {
  // Diagram buttons
  const btnContainer = document.getElementById('diagram-buttons');
  Object.keys(DIAGRAMS).forEach((name, i) => {
    const diag = DIAGRAMS[name];
    const btn = document.createElement('button');
    btn.className = 'btn' + (name === 'D4' ? ' btn-primary' : '');
    btn.textContent = diag.name;
    btn.addEventListener('click', () => {
      btnContainer.querySelectorAll('.btn').forEach(b => b.classList.remove('btn-primary'));
      btn.classList.add('btn-primary');
      foldingViz.setDiagram(name);
      document.getElementById('fold-label').textContent = `${diag.name} → ${diag.foldedType}`;
    });
    btnContainer.appendChild(btn);
  });

  // Transport controls
  document.getElementById('btn-play').addEventListener('click', () => foldingViz.play());
  document.getElementById('btn-step').addEventListener('click', () => foldingViz.step());
  document.getElementById('btn-reset').addEventListener('click', () => foldingViz.reset());

  // Suzuki/Ree tabs
  const srTabs = document.getElementById('sr-tabs');
  [{ label: 'Suzuki ²B₂', value: 'suzuki' }, { label: 'Ree ²G₂', value: 'reeG2' }, { label: 'Ree ²F₄', value: 'reeF4' }].forEach((t, i) => {
    const btn = document.createElement('button');
    btn.className = 'tab' + (i === 0 ? ' active' : '');
    btn.textContent = t.label;
    btn.addEventListener('click', () => {
      srTabs.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      suzukiViz.setFamily(t.value);
    });
    srTabs.appendChild(btn);
  });
}

init();
