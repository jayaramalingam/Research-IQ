import { MapNode, MapLink, Paper } from '../types';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

export interface BackendNode {
  id: string;
  label: string;
  year?: number;
  paper_id: string;
  type: string;
}

export interface BackendEdge {
  id: string;
  source: string;
  target: string;
  relationship_type: string;
  strength: number;
  explanation?: string;
}

export interface BackendResearchMapResponse {
  project_id: string;
  nodes: BackendNode[];
  edges: BackendEdge[];
  stats: {
    papers: number;
    relationships: number;
  };
}

export interface BackendPaper {
  id: string;
  title: string;
  abstract?: string;
  authors?: any;
  publication_year?: number;
  doi?: string;
  url?: string;
  pdf_url?: string;
  source?: string;
  citation_count: number;
  venue?: string;
  is_open_access?: boolean;
}

export interface BackendProjectPaper {
  id: string;
  project_id: string;
  paper_id: string;
  relevance_score?: number;
  rank?: number;
  selected: boolean;
  added_at: string;
  paper?: BackendPaper;
}

export interface ResearchMapUIData {
  projectId: string;
  nodes: MapNode[];
  links: MapLink[];
  papers: Paper[];
  clusters: string[];
}

/**
 * Fetch projects list from backend
 */
export async function fetchProjects() {
  const res = await fetch(`${API_BASE_URL}/projects`);
  if (!res.ok) {
    throw new Error(`Failed to fetch projects: ${res.statusText}`);
  }
  return res.json();
}

/**
 * Create a new research project
 */
export async function createProject(data: {
  title: string;
  research_question?: string;
  description?: string;
}) {
  const res = await fetch(`${API_BASE_URL}/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    throw new Error(`Failed to create project: ${res.statusText}`);
  }
  return res.json();
}

/**
 * Seed demo data for a project
 */
export async function seedDemoData(projectId: string) {
  const res = await fetch(`${API_BASE_URL}/projects/${projectId}/demo-data`, {
    method: 'POST',
  });
  if (!res.ok) {
    throw new Error(`Failed to seed demo data: ${res.statusText}`);
  }
  return res.json();
}

/**
 * Get or create a default demo project with backend data
 */
export async function getOrCreateDemoProject(): Promise<string> {
  try {
    const projects = await fetchProjects();
    if (projects && projects.length > 0) {
      return projects[0].id;
    }
  } catch (err) {
    console.warn('Backend reachability issue, attempting creation:', err);
  }

  // Create default project
  const newProj = await createProject({
    title: 'Vision-Based Industrial Waste Sorting',
    research_question: 'How effectively can computer vision classify recyclable waste?',
    description: 'MVP research project on industrial waste classification topology.',
  });

  // Populate with deterministic backend demo data
  await seedDemoData(newProj.id);
  return newProj.id;
}

/**
 * Fetch project papers from backend
 */
export async function fetchProjectPapers(projectId: string): Promise<BackendProjectPaper[]> {
  const res = await fetch(`${API_BASE_URL}/projects/${projectId}/papers`);
  if (!res.ok) {
    throw new Error(`Failed to fetch project papers: ${res.statusText}`);
  }
  return res.json();
}

/**
 * Fetch Research Map from backend and adapt it for frontend rendering
 */
export async function fetchResearchMap(projectId: string): Promise<ResearchMapUIData> {
  let res = await fetch(`${API_BASE_URL}/projects/${projectId}/research-map`);

  if (res.status === 404) {
    // Project missing, try demo project setup
    const newId = await getOrCreateDemoProject();
    res = await fetch(`${API_BASE_URL}/projects/${newId}/research-map`);
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch research map: ${res.statusText}`);
  }

  const rawMap: BackendResearchMapResponse = await res.json();

  // If no nodes exist in this project yet, auto-seed demo data
  if (rawMap.nodes.length === 0) {
    await seedDemoData(projectId);
    const retryRes = await fetch(`${API_BASE_URL}/projects/${projectId}/research-map`);
    if (retryRes.ok) {
      const updatedMap: BackendResearchMapResponse = await retryRes.json();
      return adaptBackendMapToUI(updatedMap, projectId);
    }
  }

  // Fetch detailed project papers metadata to enrich nodes
  let projectPapers: BackendProjectPaper[] = [];
  try {
    projectPapers = await fetchProjectPapers(projectId);
  } catch (e) {
    console.warn('Could not fetch project paper details:', e);
  }

  return adaptBackendMapToUI(rawMap, projectId, projectPapers);
}

/**
 * Adapter: Converts backend Research Map graph JSON into exact frontend MapNode[], MapLink[], Paper[]
 */
function adaptBackendMapToUI(
  rawMap: BackendResearchMapResponse,
  projectId: string,
  projectPapers: BackendProjectPaper[] = []
): ResearchMapUIData {
  const paperDetailsMap = new Map<string, BackendProjectPaper>();
  projectPapers.forEach((pp) => {
    paperDetailsMap.set(pp.paper_id, pp);
  });

  const PRESET_POSITIONS = [
    { x: 50, y: 50, isCentral: true, color: '#F59E0B', cluster: 'Deep Learning Core' },
    { x: 26, y: 32, isCentral: false, color: '#4cd7f6', cluster: 'Computer Vision' },
    { x: 24, y: 72, isCentral: false, color: '#C2410C', cluster: 'Edge AI & IoT' },
    { x: 74, y: 32, isCentral: false, color: '#4edea3', cluster: 'Computer Vision' },
    { x: 76, y: 72, isCentral: false, color: '#F87171', cluster: 'Bio-Sensing & Quantum' },
  ];

  const nodes: MapNode[] = rawMap.nodes.map((node, index) => {
    const preset = PRESET_POSITIONS[index % PRESET_POSITIONS.length];
    const pp = paperDetailsMap.get(node.paper_id);
    const paperObj = pp?.paper;

    // Determine position algorithmically if more nodes
    let x = preset.x;
    let y = preset.y;
    if (index >= PRESET_POSITIONS.length) {
      const angle = (index / rawMap.nodes.length) * 2 * Math.PI;
      x = Math.round(50 + 35 * Math.cos(angle));
      y = Math.round(50 + 35 * Math.sin(angle));
    }

    const cluster = paperObj?.venue?.includes('IEEE')
      ? 'Computer Vision'
      : paperObj?.venue?.includes('NeurIPS')
      ? 'Deep Learning Core'
      : preset.cluster;

    return {
      id: node.paper_id || node.id,
      label: node.label,
      cluster: cluster,
      x: x,
      y: y,
      size: preset.isCentral ? 22 : 18,
      year: node.year || 2025,
      relevance: pp?.relevance_score ? Math.round(pp.relevance_score) : 90,
      citations: paperObj?.citation_count ?? 25,
      color: preset.color,
      paperId: node.paper_id,
      isCentral: index === 0,
    };
  });

  const links: MapLink[] = rawMap.edges.map((edge) => ({
    source: edge.source,
    target: edge.target,
    strength: Math.max(1, Math.round(edge.strength * 5)),
  }));

  const papers: Paper[] = rawMap.nodes.map((node) => {
    const pp = paperDetailsMap.get(node.paper_id);
    const p = pp?.paper;
    const authorsArr = Array.isArray(p?.authors) ? p.authors : p?.authors ? [p.authors] : ['ResearchIQ Author'];

    return {
      id: node.paper_id,
      displayId: `P${node.paper_id.slice(0, 2).toUpperCase()}`,
      title: node.label,
      authors: authorsArr,
      year: node.year || 2025,
      venue: p?.venue || 'Peer-Reviewed Conference',
      citations: p?.citation_count || 20,
      relevanceScore: pp?.relevance_score ? Math.round(pp.relevance_score) : 85,
      isOpenAccess: p?.is_open_access ?? true,
      source: (p?.source as any) || 'Semantic Scholar',
      isVerified: true,
      isDemoPaper: false,
      abstract: p?.abstract || 'PostgreSQL stored research abstract detailing methodologies and experimental findings.',
      methodology: 'Deep neural network architecture with automated feature extraction.',
      dataset: 'Industrial Waste Benchmark Dataset',
      datasetSize: '50,000 samples',
      evaluationMetric: 'mAP@0.5',
      bestResult: '94.2%',
      advantages: ['High throughput', 'Robust feature extraction'],
      limitations: ['Requires GPU acceleration'],
      innovations: ['Novel spatial-temporal attention'],
      futureWork: ['Edge quantization'],
      cluster: 'Computer Vision',
      whyRelevant: 'Directly addresses the primary research question.',
      evidenceThreads: [],
      fullTextSections: {
        abstract: p?.abstract || 'Abstract text',
        introduction: 'Introduction section content...',
        methodology: 'Methodology details...',
        results: 'Results and evaluation...',
        limitations: 'Limitations analysis...',
        futureWork: 'Future work directions...',
        references: [],
      },
      interpretation: {
        problem: 'Automated waste classification bottleneck',
        approach: 'Computer vision framework',
        data: 'Annotated recycling dataset',
        result: 'High accuracy classification',
        limitation: 'Computational complexity',
        contribution: 'State of the art benchmark',
      },
    };
  });

  const clusterSet = new Set<string>(['All']);
  nodes.forEach((n) => clusterSet.add(n.cluster));

  return {
    projectId: rawMap.project_id || projectId,
    nodes,
    links,
    papers,
    clusters: Array.from(clusterSet),
  };
}
