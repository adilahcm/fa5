// ===================== DARK MODE =====================
(function () {
  var saved = localStorage.getItem('fa5_theme') || 'light';
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();

// ===================== LAYOUT CONSTANTS =====================
var NODE_W    = 170;  // node width
var NODE_H    = 48;   // node height (L1/L2/L3)
var ROOT_W    = 220;  // root ellipse width
var ROOT_H    = 56;   // root ellipse height
var H_GAP     = 28;   // horizontal gap between siblings
var V_GAP     = 72;   // vertical gap between levels
var PAD_X     = 44;
var PAD_Y     = 44;
var L1_RX     = 14;   // rounded rect corner radius
var L2_RX     = 999;  // pill shape
var FONT_ROOT = 13;
var FONT_L1   = 12;
var FONT_L2   = 11;

// ===================== BRANCH COLOUR PALETTES =====================
var BRANCH_COLORS = [
  { fill: '#1e40af', text: '#fff', edge: '#93c5fd', l2fill: '#dbeafe', l2text: '#1e3a8a' },
  { fill: '#059669', text: '#fff', edge: '#6ee7b7', l2fill: '#d1fae5', l2text: '#065f46' },
  { fill: '#7c3aed', text: '#fff', edge: '#c4b5fd', l2fill: '#ede9fe', l2text: '#4c1d95' },
  { fill: '#d97706', text: '#fff', edge: '#fcd34d', l2fill: '#fef3c7', l2text: '#78350f' },
  { fill: '#db2777', text: '#fff', edge: '#f9a8d4', l2fill: '#fce7f3', l2text: '#831843' },
  { fill: '#0891b2', text: '#fff', edge: '#67e8f9', l2fill: '#cffafe', l2text: '#164e63' },
];

var BRANCH_COLORS_DARK = [
  { fill: '#3b82f6', text: '#fff', edge: '#93c5fd', l2fill: '#1e3a5f', l2text: '#bfdbfe' },
  { fill: '#10b981', text: '#fff', edge: '#6ee7b7', l2fill: '#064e3b', l2text: '#a7f3d0' },
  { fill: '#8b5cf6', text: '#fff', edge: '#c4b5fd', l2fill: '#2e1065', l2text: '#ddd6fe' },
  { fill: '#f59e0b', text: '#1e293b', edge: '#fcd34d', l2fill: '#2d1a00', l2text: '#fde68a' },
  { fill: '#ec4899', text: '#fff', edge: '#f9a8d4', l2fill: '#500724', l2text: '#fbcfe8' },
  { fill: '#06b6d4', text: '#fff', edge: '#67e8f9', l2fill: '#083344', l2text: '#a5f3fc' },
];

// ===================== HELPERS =====================
function svgEl(tag, attrs) {
  var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
  return el;
}

function isDark() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function getBranchColor(idx) {
  var palette = isDark() ? BRANCH_COLORS_DARK : BRANCH_COLORS;
  return palette[idx % palette.length];
}

function wrapText(text, maxWidth, fontSize) {
  var charsPerLine = Math.floor(maxWidth / (fontSize * 0.60));
  var words = text.split(' ');
  var lines = [];
  var current = '';
  words.forEach(function (w) {
    var candidate = current ? current + ' ' + w : w;
    if (candidate.length <= charsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
    }
  });
  if (current) lines.push(current);
  return lines;
}

// ===================== TREE BUILD =====================
// Build a full n-level tree from flat node list.
// Returns: { nodeMap, childrenOf, branchIndex, levelOf }
function buildTree(nodes) {
  // Map id → node
  var nodeMap = { root: { id: 'root', parent: null } };
  nodes.forEach(function (n) { nodeMap[n.id] = n; });

  // Children map for every id
  var childrenOf = { root: [] };
  nodes.forEach(function (n) { childrenOf[n.id] = []; });
  nodes.forEach(function (n) {
    if (childrenOf[n.parent] !== undefined) childrenOf[n.parent].push(n);
    else childrenOf[n.parent] = [n];
  });

  // Level of each node (BFS from root)
  var levelOf = { root: 0 };
  var queue = ['root'];
  while (queue.length) {
    var cur = queue.shift();
    (childrenOf[cur] || []).forEach(function (child) {
      levelOf[child.id] = (levelOf[cur] || 0) + 1;
      queue.push(child.id);
    });
  }

  // Branch index — which L1 ancestor does this node belong to?
  var branchIndex = {};
  var l1Nodes = (childrenOf['root'] || []);
  l1Nodes.forEach(function (n, i) {
    branchIndex[n.id] = i;
    // Propagate to all descendants via BFS
    var bfsQ = [n.id];
    while (bfsQ.length) {
      var cur = bfsQ.shift();
      (childrenOf[cur] || []).forEach(function (child) {
        branchIndex[child.id] = i;
        bfsQ.push(child.id);
      });
    }
  });

  return { nodeMap: nodeMap, childrenOf: childrenOf, branchIndex: branchIndex, levelOf: levelOf };
}

// ===================== LAYOUT =====================
// Recursive layout: assign x,y to every node.
// Returns: { positions, svgW, svgH }
function buildLayout(mindmapData) {
  var nodes = mindmapData.nodes;
  var tree  = buildTree(nodes);
  var childrenOf = tree.childrenOf;
  var levelOf    = tree.levelOf;
  var branchIndex = tree.branchIndex;

  // Compute minimum subtree width for each node (recursive)
  var subtreeW = {};
  function calcSubtreeW(id) {
    var children = childrenOf[id] || [];
    if (children.length === 0) {
      subtreeW[id] = id === 'root' ? ROOT_W : NODE_W;
      return subtreeW[id];
    }
    var total = 0;
    children.forEach(function (c) {
      total += calcSubtreeW(c.id);
    });
    total += (children.length - 1) * H_GAP;
    var selfW = id === 'root' ? ROOT_W : NODE_W;
    subtreeW[id] = Math.max(total, selfW);
    return subtreeW[id];
  }
  calcSubtreeW('root');

  var svgW = subtreeW['root'] + PAD_X * 2;
  if (svgW < 680) svgW = 680;

  // Assign positions via BFS, centring each node over its children
  var positions = {};
  var rootX = svgW / 2;
  var rootY = PAD_Y + ROOT_H / 2;
  positions['root'] = { x: rootX, y: rootY };

  // For each node, distribute its children evenly centred under it
  var bfsQ = ['root'];
  while (bfsQ.length) {
    var cur = bfsQ.shift();
    var children = childrenOf[cur] || [];
    if (children.length === 0) continue;

    var parentPos = positions[cur];
    var parentH   = cur === 'root' ? ROOT_H : NODE_H;
    var childY    = parentPos.y + parentH / 2 + V_GAP + NODE_H / 2;

    // Total width of children row
    var rowW = 0;
    children.forEach(function (c) { rowW += subtreeW[c.id]; });
    rowW += (children.length - 1) * H_GAP;

    var startX = parentPos.x - rowW / 2;
    children.forEach(function (c) {
      positions[c.id] = {
        x: startX + subtreeW[c.id] / 2,
        y: childY
      };
      startX += subtreeW[c.id] + H_GAP;
      bfsQ.push(c.id);
    });
  }

  var maxY = 0;
  Object.values(positions).forEach(function (p) { if (p.y > maxY) maxY = p.y; });
  var svgH = maxY + NODE_H / 2 + PAD_Y;

  return {
    positions: positions,
    svgW: svgW, svgH: svgH,
    tree: tree,
    levelOf: levelOf,
    branchIndex: branchIndex,
    childrenOf: childrenOf,
    nodes: nodes
  };
}

// ===================== RENDER SVG =====================
function renderMindMap(mindmapData) {
  var layout    = buildLayout(mindmapData);
  var positions = layout.positions;
  var levelOf   = layout.levelOf;
  var branchIndex = layout.branchIndex;
  var childrenOf  = layout.childrenOf;

  var svg = svgEl('svg', {
    viewBox: '0 0 ' + layout.svgW + ' ' + layout.svgH,
    'class': 'mindmap-svg',
    xmlns: 'http://www.w3.org/2000/svg'
  });

  // ── Defs: drop shadow + gradient ───────────────────────────
  var defs = svgEl('defs', {});

  var filter = svgEl('filter', { id: 'mm-shadow', x: '-20%', y: '-20%', width: '140%', height: '140%' });
  var feDS   = svgEl('feDropShadow', { dx: '0', dy: '2', stdDeviation: '3', 'flood-color': 'rgba(0,0,0,0.15)' });
  filter.appendChild(feDS);
  defs.appendChild(filter);

  var grad  = svgEl('linearGradient', { id: 'root-grad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' });
  var stop1 = svgEl('stop', { offset: '0%',   'stop-color': isDark() ? '#3b82f6' : '#1e40af' });
  var stop2 = svgEl('stop', { offset: '100%', 'stop-color': isDark() ? '#6366f1' : '#4f46e5' });
  grad.appendChild(stop1);
  grad.appendChild(stop2);
  defs.appendChild(grad);
  svg.appendChild(defs);

  // ── Helper: add wrapped text to a group ────────────────────
  function addTextLines(g, label, nodeW, nodeH, fontSize, textColor) {
    var lines  = wrapText(label, nodeW - 20, fontSize);
    var lineH  = fontSize + 3;
    var totalH = lines.length * lineH;
    var startY = (nodeH - totalH) / 2 + fontSize;
    lines.forEach(function (line, li) {
      var t = svgEl('text', {
        x: nodeW / 2,
        y: startY + li * lineH,
        'text-anchor': 'middle',
        'font-family': 'Inter, system-ui, sans-serif',
        'font-size': fontSize,
        'font-weight': li === 0 ? '600' : '400',
        fill: textColor
      });
      t.textContent = line;
      g.appendChild(t);
    });
  }

  // ── Draw edges (behind nodes) ────────────────────────────────
  function drawEdge(fromId, toId, strokeColor) {
    var from  = positions[fromId];
    var to    = positions[toId];
    if (!from || !to) return;
    var fromH = fromId === 'root' ? ROOT_H : NODE_H;
    var midY  = (from.y + fromH / 2 + to.y - NODE_H / 2) / 2;
    var path  = svgEl('path', {
      d: 'M ' + from.x + ' ' + (from.y + fromH / 2) +
         ' C ' + from.x + ' ' + midY + ', ' + to.x + ' ' + midY + ', ' +
         to.x + ' ' + (to.y - NODE_H / 2),
      fill: 'none',
      stroke: strokeColor,
      'stroke-width': '2',
      'stroke-linecap': 'round'
    });
    svg.appendChild(path);
  }

  // Draw all edges
  layout.nodes.forEach(function (n) {
    var bi  = branchIndex[n.id] !== undefined ? branchIndex[n.id] : 0;
    var col = getBranchColor(bi);
    drawEdge(n.parent, n.id, col.edge);
  });

  // ── Root node — ellipse ─────────────────────────────────────
  (function () {
    var pos = positions['root'];
    var g   = svgEl('g', {});
    g.setAttribute('transform', 'translate(' + (pos.x - ROOT_W / 2) + ',' + (pos.y - ROOT_H / 2) + ')');

    var ellipse = svgEl('ellipse', {
      cx: ROOT_W / 2, cy: ROOT_H / 2,
      rx: ROOT_W / 2, ry: ROOT_H / 2,
      fill: 'url(#root-grad)',
      filter: 'url(#mm-shadow)'
    });
    g.appendChild(ellipse);
    addTextLines(g, mindmapData.root, ROOT_W, ROOT_H, FONT_ROOT, '#ffffff');
    svg.appendChild(g);
  })();

  // ── All other nodes ─────────────────────────────────────────
  layout.nodes.forEach(function (n) {
    var pos  = positions[n.id];
    if (!pos) return;
    var bi   = branchIndex[n.id] !== undefined ? branchIndex[n.id] : 0;
    var col  = getBranchColor(bi);
    var lv   = levelOf[n.id] || 1;

    var g = svgEl('g', {});
    g.setAttribute('transform', 'translate(' + (pos.x - NODE_W / 2) + ',' + (pos.y - NODE_H / 2) + ')');

    if (lv === 1) {
      // Rounded rect — solid colour
      var rect = svgEl('rect', {
        width: NODE_W, height: NODE_H,
        rx: L1_RX, ry: L1_RX,
        fill: col.fill,
        filter: 'url(#mm-shadow)'
      });
      g.appendChild(rect);
      addTextLines(g, n.label, NODE_W, NODE_H, FONT_L1, col.text);
    } else {
      // Pill — tinted fill with coloured border
      var pill = svgEl('rect', {
        width: NODE_W, height: NODE_H,
        rx: L2_RX, ry: L2_RX,
        fill: col.l2fill,
        stroke: col.fill,
        'stroke-width': '1.5'
      });
      g.appendChild(pill);
      addTextLines(g, n.label, NODE_W, NODE_H, FONT_L2, col.l2text);
    }

    svg.appendChild(g);
  });

  return svg;
}

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', function () {

  var toggleBtn = document.getElementById('dark-toggle');
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      toggleBtn.textContent = '☀️';
    } else {
      document.documentElement.removeAttribute('data-theme');
      toggleBtn.textContent = '🌙';
    }
    localStorage.setItem('fa5_theme', theme);
    // Re-render with correct colours
    var container = document.getElementById('mindmap-container');
    var existing  = container.querySelector('svg');
    if (existing && window._currentMindmapData) {
      container.removeChild(existing);
      container.appendChild(renderMindMap(window._currentMindmapData));
    }
  }
  applyTheme(localStorage.getItem('fa5_theme') || 'light');
  toggleBtn.addEventListener('click', function () {
    var t = localStorage.getItem('fa5_theme') || 'light';
    applyTheme(t === 'dark' ? 'light' : 'dark');
  });

  var params  = new URLSearchParams(window.location.search);
  var topicId = parseInt(params.get('topic'), 10) || 1;
  var topic   = topics.find(function (t) { return t.id === topicId; });

  if (!topic || !topic.mindmap) {
    document.getElementById('mindmap-container').innerHTML =
      '<p style="text-align:center; color:var(--color-muted); padding:2rem;">Mind map tidak dijumpai untuk topik ini.</p>';
    return;
  }

  document.title = 'FA5 — Mind Map: ' + topic.title;
  document.getElementById('mm-title').textContent = '🗺️ ' + topic.title;
  document.getElementById('mm-standard').textContent = topic.standard;

  window._currentMindmapData = topic.mindmap;
  document.getElementById('mindmap-container').appendChild(renderMindMap(topic.mindmap));
});
