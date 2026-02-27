/**
 * Visualization 2: Suzuki & Ree Group Parameter Explorer
 */
import { SUZUKI_GROUPS, REE_G2_GROUPS, REE_F4_GROUPS, ORDER_FORMULAS } from '../data.js';

export function createSuzukiRee(container, infoContainer) {
  let family = 'suzuki';
  const color = '#34D399';

  const width = 550;
  const height = 350;

  const svg = d3.select(container)
    .append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('width', '100%')
    .attr('style', 'max-width: 550px');

  const barGroup = svg.append('g');
  const labelGroup = svg.append('g');

  function getData() {
    switch (family) {
      case 'suzuki': return SUZUKI_GROUPS;
      case 'reeG2': return REE_G2_GROUPS;
      case 'reeF4': return REE_F4_GROUPS;
      default: return SUZUKI_GROUPS;
    }
  }

  function draw() {
    barGroup.selectAll('*').remove();
    labelGroup.selectAll('*').remove();

    const data = getData();
    const margin = { top: 50, right: 30, bottom: 80, left: 70 };
    const chartW = width - margin.left - margin.right;
    const chartH = height - margin.top - margin.bottom;

    // Use log scale for orders
    const maxOrder = Math.max(...data.map(d => typeof d.order === 'number' ? d.order : 1e20));
    const orders = data.map(d => typeof d.order === 'number' ? d.order : 1e20);

    const x = d3.scaleBand()
      .domain(data.map(d => d.name))
      .range([0, chartW])
      .padding(0.3);

    const y = d3.scaleLog()
      .domain([1, maxOrder * 10])
      .range([chartH, 0]);

    const g = barGroup.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Bars
    g.selectAll('.bar')
      .data(data)
      .join('rect')
      .attr('x', d => x(d.name))
      .attr('y', d => y(d.order))
      .attr('width', x.bandwidth())
      .attr('height', d => chartH - y(d.order))
      .attr('fill', color)
      .attr('fill-opacity', 0.6)
      .attr('rx', 4)
      .style('cursor', 'pointer')
      .on('mouseenter', function() { d3.select(this).attr('fill-opacity', 0.9); })
      .on('mouseleave', function() { d3.select(this).attr('fill-opacity', 0.6); })
      .on('click', (event, d) => showGroupInfo(d));

    // Labels on bars
    g.selectAll('.bar-label')
      .data(data)
      .join('text')
      .attr('x', d => x(d.name) + x.bandwidth() / 2)
      .attr('y', d => y(d.order) - 8)
      .attr('text-anchor', 'middle')
      .attr('fill', color)
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', '10px')
      .text(d => formatOrder(d.order));

    // X axis labels
    g.selectAll('.x-label')
      .data(data)
      .join('text')
      .attr('x', d => x(d.name) + x.bandwidth() / 2)
      .attr('y', chartH + 20)
      .attr('text-anchor', 'middle')
      .attr('fill', '#8892a4')
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', '10px')
      .text(d => d.name);

    // Q values
    g.selectAll('.q-label')
      .data(data)
      .join('text')
      .attr('x', d => x(d.name) + x.bandwidth() / 2)
      .attr('y', chartH + 35)
      .attr('text-anchor', 'middle')
      .attr('fill', '#4a5568')
      .attr('font-size', '9px')
      .text(d => `q=${d.q}`);

    // Title
    const titles = { suzuki: 'Suzuki Groups ²B₂(q)', reeG2: 'Ree Groups ²G₂(q)', reeF4: 'Ree Groups ²F₄(q)' };
    labelGroup.append('text')
      .attr('x', width / 2).attr('y', 25)
      .attr('text-anchor', 'middle')
      .attr('fill', color)
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', '14px')
      .text(titles[family]);

    // Y axis label
    labelGroup.append('text')
      .attr('transform', `translate(20,${height/2}) rotate(-90)`)
      .attr('text-anchor', 'middle')
      .attr('fill', '#8892a4')
      .attr('font-size', '11px')
      .text('Group Order (log scale)');

    updateFormula();
  }

  function formatOrder(n) {
    if (typeof n !== 'number') return n;
    if (n >= 1e15) return n.toExponential(1);
    if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
    return String(n);
  }

  function showGroupInfo(d) {
    if (!infoContainer) return;
    infoContainer.innerHTML = `
      <strong style="color:${color}">${d.name}</strong><br>
      q = ${d.q}, m = ${d.m}<br>
      Order: ${typeof d.order === 'number' ? d.order.toLocaleString() : d.order}
      ${d.note ? `<br><em>${d.note}</em>` : ''}
    `;
  }

  function updateFormula() {
    if (!infoContainer) return;
    const formula = ORDER_FORMULAS[family];
    infoContainer.innerHTML = `<strong>Order formula:</strong><br>${formula}`;
  }

  function setFamily(f) {
    family = f;
    draw();
  }

  draw();
  return { setFamily };
}
