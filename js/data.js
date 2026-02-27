/**
 * Data for Twisted Groups - Diagram automorphisms and foldings
 */

export const DIAGRAMS = {
  A3: {
    name: 'A₃', nodes: [
      { id: 0, x: 0, y: 0, label: '1' },
      { id: 1, x: 100, y: 0, label: '2' },
      { id: 2, x: 200, y: 0, label: '3' }
    ],
    edges: [{ from: 0, to: 1, type: 'single' }, { from: 1, to: 2, type: 'single' }],
    automorphism: { order: 2, map: [2, 1, 0], description: 'Reversal: 1↔3' },
    foldedType: 'C₂',
    twistedName: '²A₃(q)',
    foldedNodes: [
      { id: 0, x: 0, y: 0, label: '1=3' },
      { id: 1, x: 100, y: 0, label: '2' }
    ],
    foldedEdges: [{ from: 0, to: 1, type: 'double', arrow: 'left' }]
  },
  A5: {
    name: 'A₅', nodes: [
      { id: 0, x: 0, y: 0, label: '1' },
      { id: 1, x: 80, y: 0, label: '2' },
      { id: 2, x: 160, y: 0, label: '3' },
      { id: 3, x: 240, y: 0, label: '4' },
      { id: 4, x: 320, y: 0, label: '5' }
    ],
    edges: [
      { from: 0, to: 1, type: 'single' }, { from: 1, to: 2, type: 'single' },
      { from: 2, to: 3, type: 'single' }, { from: 3, to: 4, type: 'single' }
    ],
    automorphism: { order: 2, map: [4, 3, 2, 1, 0], description: 'Reversal: 1↔5, 2↔4' },
    foldedType: 'C₃',
    twistedName: '²A₅(q)',
    foldedNodes: [
      { id: 0, x: 0, y: 0, label: '1=5' },
      { id: 1, x: 100, y: 0, label: '2=4' },
      { id: 2, x: 200, y: 0, label: '3' }
    ],
    foldedEdges: [
      { from: 0, to: 1, type: 'single' },
      { from: 1, to: 2, type: 'double', arrow: 'left' }
    ]
  },
  D4: {
    name: 'D₄', nodes: [
      { id: 0, x: 0, y: 0, label: '1' },
      { id: 1, x: 100, y: 0, label: '2' },
      { id: 2, x: 200, y: -50, label: '3' },
      { id: 3, x: 200, y: 50, label: '4' }
    ],
    edges: [
      { from: 0, to: 1, type: 'single' },
      { from: 1, to: 2, type: 'single' },
      { from: 1, to: 3, type: 'single' }
    ],
    automorphism: { order: 3, map: [0, 1, 3, 2], triality: [0, 1, 2, 3], description: 'Triality: cyclic permutation of nodes 1,3,4' },
    foldedType: 'G₂',
    twistedName: '³D₄(q)',
    foldedNodes: [
      { id: 0, x: 0, y: 0, label: '1=3=4' },
      { id: 1, x: 100, y: 0, label: '2' }
    ],
    foldedEdges: [{ from: 0, to: 1, type: 'triple', arrow: 'right' }]
  },
  D5: {
    name: 'D₅', nodes: [
      { id: 0, x: 0, y: 0, label: '1' },
      { id: 1, x: 80, y: 0, label: '2' },
      { id: 2, x: 160, y: 0, label: '3' },
      { id: 3, x: 240, y: -40, label: '4' },
      { id: 4, x: 240, y: 40, label: '5' }
    ],
    edges: [
      { from: 0, to: 1, type: 'single' }, { from: 1, to: 2, type: 'single' },
      { from: 2, to: 3, type: 'single' }, { from: 2, to: 4, type: 'single' }
    ],
    automorphism: { order: 2, map: [0, 1, 2, 4, 3], description: 'Swap: 4↔5' },
    foldedType: 'B₃',
    twistedName: '²D₅(q)',
    foldedNodes: [
      { id: 0, x: 0, y: 0, label: '1' },
      { id: 1, x: 100, y: 0, label: '2' },
      { id: 2, x: 200, y: 0, label: '3' },
      { id: 3, x: 300, y: 0, label: '4=5' }
    ],
    foldedEdges: [
      { from: 0, to: 1, type: 'single' }, { from: 1, to: 2, type: 'single' },
      { from: 2, to: 3, type: 'double', arrow: 'right' }
    ]
  },
  E6: {
    name: 'E₆', nodes: [
      { id: 0, x: 0, y: 0, label: '1' },
      { id: 1, x: 80, y: 0, label: '2' },
      { id: 2, x: 160, y: 0, label: '3' },
      { id: 3, x: 240, y: 0, label: '4' },
      { id: 4, x: 320, y: 0, label: '5' },
      { id: 5, x: 160, y: -70, label: '6' }
    ],
    edges: [
      { from: 0, to: 1, type: 'single' }, { from: 1, to: 2, type: 'single' },
      { from: 2, to: 3, type: 'single' }, { from: 3, to: 4, type: 'single' },
      { from: 2, to: 5, type: 'single' }
    ],
    automorphism: { order: 2, map: [4, 3, 2, 1, 0, 5], description: 'Reflection: 1↔5, 2↔4' },
    foldedType: 'F₄',
    twistedName: '²E₆(q)',
    foldedNodes: [
      { id: 0, x: 0, y: 0, label: '1=5' },
      { id: 1, x: 100, y: 0, label: '2=4' },
      { id: 2, x: 200, y: 0, label: '3' },
      { id: 3, x: 200, y: -60, label: '6' }
    ],
    foldedEdges: [
      { from: 0, to: 1, type: 'single' },
      { from: 1, to: 2, type: 'double', arrow: 'right' },
      { from: 2, to: 3, type: 'single' }
    ]
  }
};

export const SUZUKI_GROUPS = [
  { name: '²B₂(8)', q: 8, m: 1, order: 29120 },
  { name: '²B₂(32)', q: 32, m: 2, order: 32537600 },
  { name: '²B₂(128)', q: 128, m: 3, order: 34093383680 },
  { name: '²B₂(512)', q: 512, m: 4, order: 35115652612096 }
];

export const REE_G2_GROUPS = [
  { name: '²G₂(27)', q: 27, m: 1, order: 10073444472 },
  { name: '²G₂(243)', q: 243, m: 2, order: 2313514792942695424 }
];

export const REE_F4_GROUPS = [
  { name: '²F₄(2)', q: 2, m: 0, order: 17971200, note: "Tits group ²F₄(2)' is simple" },
  { name: '²F₄(8)', q: 8, m: 1, order: 28343492028211200 }
];

export const ORDER_FORMULAS = {
  suzuki: 'q²(q² + 1)(q - 1) where q = 2^(2m+1)',
  reeG2: 'q³(q³ + 1)(q - 1) where q = 3^(2m+1)',
  reeF4: 'q¹²(q⁶ + 1)(q⁴ - 1)(q³ + 1)(q - 1) where q = 2^(2m+1)'
};
