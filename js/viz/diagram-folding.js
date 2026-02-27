/**
 * Visualization 1: Diagram Automorphism Animator
 * Shows Dynkin diagram folding with smooth animation
 */
import { DIAGRAMS } from '../data.js';

export function createDiagramFolding(container, initialDiagram = 'D4') {
  let diagramName = initialDiagram;
  let foldState = 0; // 0=original, 1=highlighted orbits, 2=folding, 3=folded
  let animating = false;

  const color = '#34D399';
  const width = 650;
  const height = 300;

  const svg = d3.select(container)
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('width', '100%')
    .attr('style', 'max-width: 650px');

  const edgeGroup = svg.append('g');
  const nodeGroup = svg.append('g');
  const arrowGroup = svg.append('g');
  const labelGroup = svg.append('g');

  const orbitColors = ['#34D399', '#F472B6', '#FBBF24', '#60A5FA', '#FF6B6B'];

  function draw() {
    edgeGroup.selectAll('*').remove();
    nodeGroup.selectAll('*').remove();
    arrowGroup.selectAll('*').remove();
    labelGroup.selectAll('*').remove();

    const diag = DIAGRAMS[diagramName];
    if (!diag) return;

    if (foldState <= 2) {
      drawOriginal(diag);
    }
    if (foldState === 3) {
      drawFolded(diag);
    }
  }

  function drawOriginal(diag) {
    const nodes = diag.nodes;
    const edges = diag.edges;
    const auto = diag.automorphism;
    const maxX = Math.max(...nodes.map(n => n.x));
    const offsetX = (width / 2) - maxX / 2;
    const offsetY = height / 2;

    // Edges
    edges.forEach(e => {
      const from = nodes[e.from], to = nodes[e.to];
      drawEdge(edgeGroup, from.x + offsetX, from.y + offsetY, to.x + offsetX, to.y + offsetY, e.type, 'rgba(52, 211, 153, 0.4)');
    });

    // Orbit highlighting (state 1+)
    const orbits = computeOrbits(nodes.length, auto.map);

    // Nodes
    nodes.forEach((n, i) => {
      const orbitIdx = orbits.findIndex(o => o.includes(i));
      const isInOrbit = orbits[orbitIdx] && orbits[orbitIdx].length > 1;
      const nodeColor = (foldState >= 1 && isInOrbit) ? orbitColors[orbitIdx % orbitColors.length] : color;

      const g = nodeGroup.append('g');

      g.append('circle')
        .attr('cx', n.x + offsetX).attr('cy', n.y + offsetY)
        .attr('r', 16)
        .attr('fill', `${nodeColor}22`)
        .attr('stroke', nodeColor)
        .attr('stroke-width', 2);

      g.append('text')
        .attr('x', n.x + offsetX).attr('y', n.y + offsetY + 1)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', nodeColor)
        .attr('font-family', 'JetBrains Mono, monospace')
        .attr('font-size', '12px')
        .text(n.label);
    });

    // Automorphism arrows (state 1+)
    if (foldState >= 1) {
      orbits.forEach((orbit, oi) => {
        if (orbit.length <= 1) return;
        const oc = orbitColors[oi % orbitColors.length];
        for (let k = 0; k < orbit.length - 1; k++) {
          const from = nodes[orbit[k]], to = nodes[orbit[k + 1]];
          const fx = from.x + offsetX, fy = from.y + offsetY;
          const tx = to.x + offsetX, ty = to.y + offsetY;
          const mx = (fx + tx) / 2, my = (fy + ty) / 2 - 30;

          arrowGroup.append('path')
            .attr('d', `M${fx},${fy - 20} Q${mx},${my} ${tx},${ty - 20}`)
            .attr('fill', 'none')
            .attr('stroke', oc)
            .attr('stroke-width', 1.5)
            .attr('stroke-dasharray', '4,3')
            .attr('marker-end', 'url(#fold-arrow)');
        }
      });
    }

    // Title
    labelGroup.append('text')
      .attr('x', width / 2).attr('y', 25)
      .attr('text-anchor', 'middle')
      .attr('fill', color)
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', '14px')
      .text(`${diag.name} → ${diag.foldedType}`);

    labelGroup.append('text')
      .attr('x', width / 2).attr('y', height - 15)
      .attr('text-anchor', 'middle')
      .attr('fill', '#8892a4')
      .attr('font-size', '11px')
      .text(`Automorphism: ${auto.description} (order ${auto.order})`);

    // Arrow marker
    svg.selectAll('defs').remove();
    const defs = svg.append('defs');
    defs.append('marker')
      .attr('id', 'fold-arrow')
      .attr('viewBox', '0 0 10 10')
      .attr('refX', 9).attr('refY', 5)
      .attr('markerWidth', 6).attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,0 L10,5 L0,10 Z')
      .attr('fill', color);
  }

  function drawFolded(diag) {
    const nodes = diag.foldedNodes;
    const edges = diag.foldedEdges;
    const maxX = Math.max(...nodes.map(n => n.x));
    const offsetX = (width / 2) - maxX / 2;
    const offsetY = height / 2;

    edges.forEach(e => {
      const from = nodes[e.from], to = nodes[e.to];
      drawEdge(edgeGroup, from.x + offsetX, from.y + offsetY, to.x + offsetX, to.y + offsetY, e.type, color, e.arrow);
    });

    nodes.forEach(n => {
      const g = nodeGroup.append('g');
      g.append('circle')
        .attr('cx', n.x + offsetX).attr('cy', n.y + offsetY)
        .attr('r', 18)
        .attr('fill', `${color}22`)
        .attr('stroke', color)
        .attr('stroke-width', 2.5);

      g.append('text')
        .attr('x', n.x + offsetX).attr('y', n.y + offsetY + 1)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', color)
        .attr('font-family', 'JetBrains Mono, monospace')
        .attr('font-size', '10px')
        .text(n.label);
    });

    labelGroup.append('text')
      .attr('x', width / 2).attr('y', 25)
      .attr('text-anchor', 'middle')
      .attr('fill', color)
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', '16px')
      .text(`${diag.foldedType} (from ${diag.name})`);

    labelGroup.append('text')
      .attr('x', width / 2).attr('y', height - 15)
      .attr('text-anchor', 'middle')
      .attr('fill', '#ffd700')
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', '13px')
      .text(`Twisted group: ${diag.twistedName}`);
  }

  function drawEdge(group, x1, y1, x2, y2, type, strokeColor, arrow) {
    if (type === 'single') {
      group.append('line').attr('x1', x1).attr('y1', y1).attr('x2', x2).attr('y2', y2)
        .attr('stroke', strokeColor).attr('stroke-width', 2);
    } else if (type === 'double' || type === 'triple') {
      const dy = 3;
      group.append('line').attr('x1', x1).attr('y1', y1 - dy).attr('x2', x2).attr('y2', y2 - dy)
        .attr('stroke', strokeColor).attr('stroke-width', 1.5);
      group.append('line').attr('x1', x1).attr('y1', y1 + dy).attr('x2', x2).attr('y2', y2 + dy)
        .attr('stroke', strokeColor).attr('stroke-width', 1.5);
      if (type === 'triple') {
        group.append('line').attr('x1', x1).attr('y1', y1).attr('x2', x2).attr('y2', y2)
          .attr('stroke', strokeColor).attr('stroke-width', 1.5);
      }
      if (arrow) {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        const dir = arrow === 'right' ? 1 : -1;
        group.append('polygon')
          .attr('points', `${mx},${my - 7} ${mx + dir * 7},${my} ${mx},${my + 7}`)
          .attr('fill', strokeColor);
      }
    }
  }

  function computeOrbits(n, map) {
    const visited = new Array(n).fill(false);
    const orbits = [];
    for (let i = 0; i < n; i++) {
      if (visited[i]) continue;
      const orbit = [];
      let j = i;
      while (!visited[j]) {
        visited[j] = true;
        orbit.push(j);
        j = map[j];
      }
      orbits.push(orbit);
    }
    return orbits;
  }

  function step() {
    if (animating) return;
    foldState = (foldState + 1) % 4;
    draw();
  }

  function play() {
    if (animating) return;
    animating = true;
    foldState = 0;
    draw();

    function nextStep(delay) {
      setTimeout(() => {
        foldState++;
        draw();
        if (foldState < 3) {
          nextStep(800);
        } else {
          animating = false;
        }
      }, delay);
    }
    nextStep(800);
  }

  function reset() {
    foldState = 0;
    animating = false;
    draw();
  }

  function setDiagram(name) {
    diagramName = name;
    foldState = 0;
    animating = false;
    draw();
  }

  draw();

  return { step, play, reset, setDiagram };
}
