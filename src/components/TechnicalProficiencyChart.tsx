import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { OrbitSkill } from '../types';

interface TechnicalProficiencyChartProps {
  skill: OrbitSkill;
}

interface Dimension {
  axis: string;
  value: number;
}

export default function TechnicalProficiencyChart({ skill }: TechnicalProficiencyChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Derive stable dimension metrics based on the skill's base level and characteristics
  const getSkillDimensions = (item: OrbitSkill): Dimension[] => {
    const base = item.level;
    // Mapped seed offsets to give each skill a unique signature shape
    let syntaxOffset = 0;
    let optOffset = 0;
    let integOffset = 0;
    let archOffset = 0;
    let debugOffset = 0;

    switch (item.id) {
      case 'python':
        syntaxOffset = 4; optOffset = -8; integOffset = 5; archOffset = -2; debugOffset = 2;
        break;
      case 'cpp':
        syntaxOffset = 5; optOffset = 8; integOffset = -10; archOffset = 6; debugOffset = -2;
        break;
      case 'react-native':
        syntaxOffset = -3; optOffset = -6; integOffset = 10; archOffset = -4; debugOffset = 5;
        break;
      case 'django':
        syntaxOffset = 1; optOffset = -5; integOffset = 6; archOffset = 2; debugOffset = 4;
        break;
      case 'linux':
        syntaxOffset = 2; optOffset = 5; integOffset = -2; archOffset = 8; debugOffset = 5;
        break;
      case 'networking':
        syntaxOffset = -5; optOffset = -2; integOffset = 8; archOffset = 4; debugOffset = -1;
        break;
      case 'arduino':
        syntaxOffset = -2; optOffset = 4; integOffset = -3; archOffset = -8; debugOffset = 6;
        break;
      case 'raspberry':
        syntaxOffset = -4; optOffset = 2; integOffset = 5; archOffset = -2; debugOffset = -4;
        break;
      case 'android':
        syntaxOffset = -2; optOffset = -8; integOffset = 6; archOffset = -3; debugOffset = 3;
        break;
      default:
        syntaxOffset = 1; optOffset = -2; integOffset = 2; archOffset = -1; debugOffset = 1;
    }

    return [
      { axis: 'Syntax', value: Math.max(50, Math.min(100, base + syntaxOffset)) },
      { axis: 'Optimization', value: Math.max(50, Math.min(100, base + optOffset)) },
      { axis: 'Integration', value: Math.max(50, Math.min(100, base + integOffset)) },
      { axis: 'Architecture', value: Math.max(50, Math.min(100, base + archOffset)) },
      { axis: 'Debugging', value: Math.max(50, Math.min(100, base + debugOffset)) },
    ];
  };

  useEffect(() => {
    const svgElement = svgRef.current;
    if (!svgElement) return;

    // Clear previous elements
    d3.select(svgElement).selectAll('*').remove();

    const data = getSkillDimensions(skill);
    const totalAxes = data.length;

    // Setup sizes
    const width = 240;
    const height = 240;
    const margin = 25;
    const radius = Math.min(width, height) / 2 - margin;

    // SVG container customization with D3 selection
    const svg = d3.select(svgElement)
      .attr('width', width)
      .attr('height', height)
      .style('background', 'transparent');

    const g = svg.append('g')
      .attr('transform', `translate(${width / 2}, ${height / 2})`);

    // Define cyber glow filters for glowing polygons and dots
    const defs = svg.append('defs');

    // Color theme mapping support
    const skillColor = skill.color || '#00E5FF';

    const filter = defs.append('filter')
      .attr('id', 'radarGlow')
      .attr('x', '-20%')
      .attr('y', '-20%')
      .attr('width', '140%')
      .attr('height', '140%');

    filter.append('feGaussianBlur')
      .attr('stdDeviation', '4')
      .attr('result', 'blur');

    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'blur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Create background linear gradient
    const gradient = defs.append('radialGradient')
      .attr('id', 'radarGradient')
      .attr('cx', '50%')
      .attr('cy', '50%')
      .attr('r', '50%');
    
    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', skillColor)
      .attr('stop-opacity', '0.45');
    
    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', skillColor)
      .attr('stop-opacity', '0.05');

    // Radial Scale for levels (0% to 100%)
    const rScale = d3.scaleLinear()
      .domain([0, 100])
      .range([0, radius]);

    // Concentric web level grids (level multipliers: 0.25, 0.5, 0.75, 1.0)
    const levels = [25, 50, 75, 100];
    const angleSlice = (Math.PI * 2) / totalAxes;

    // Draw concentric grids
    levels.forEach((lvl) => {
      const levelRadius = rScale(lvl);
      const points: [number, number][] = [];

      for (let i = 0; i < totalAxes; i++) {
        points.push([
          levelRadius * Math.sin(i * angleSlice),
          -levelRadius * Math.cos(i * angleSlice)
        ]);
      }

      // Append polygon for grid representing cyber scope reticle
      g.append('polygon')
        .data([points])
        .attr('points', d => d.map(p => p.join(',')).join(' '))
        .style('fill', 'none')
        .style('stroke', 'rgba(0, 229, 255, 0.08)')
        .style('stroke-width', '0.75');

      // Level text markers representing technical radar thresholds
      if (lvl === 100 || lvl === 50) {
        g.append('text')
          .attr('x', 5)
          .attr('y', -levelRadius + 3)
          .attr('fill', 'rgba(0, 229, 255, 0.3)')
          .style('font-size', '7px')
          .style('font-family', '"JetBrains Mono", monospace')
          .text(`${lvl}%`);
      }
    });

    // Draw radiant axis lines
    data.forEach((_, i) => {
      const lineX = rScale(100) * Math.sin(i * angleSlice);
      const lineY = -rScale(100) * Math.cos(i * angleSlice);

      g.append('line')
        .attr('x1', 0)
        .attr('y1', 0)
        .attr('x2', lineX)
        .attr('y2', lineY)
        .style('stroke', 'rgba(0, 229, 255, 0.12)')
        .style('stroke-width', '0.75');
    });

    // Draw dimension labels
    data.forEach((d, i) => {
      const labelX = rScale(116) * Math.sin(i * angleSlice);
      const labelY = -rScale(116) * Math.cos(i * angleSlice);

      let textAnchor = 'middle';
      if (Math.abs(labelX) > 10) {
        textAnchor = labelX > 0 ? 'start' : 'end';
      }

      g.append('text')
        .attr('x', labelX)
        .attr('y', labelY + 3)
        .attr('text-anchor', textAnchor)
        .attr('fill', 'rgba(255, 255, 255, 0.65)')
        .style('font-size', '8px')
        .style('font-family', '"JetBrains Mono", monospace')
        .style('text-transform', 'uppercase')
        .style('letter-spacing', '0.05em')
        .text(d.axis);
    });

    // Outer boundary circle
    g.append('circle')
      .attr('cx', 0)
      .attr('cy', 0)
      .attr('r', radius)
      .style('fill', 'none')
      .style('stroke', 'rgba(0, 229, 255, 0.05)')
      .style('stroke-width', '1');

    // D3 Line Radial Generator to create closed radar area matching data
    const radarLine = d3.lineRadial<Dimension>()
      .radius(d => rScale(d.value))
      .angle((_, i) => i * angleSlice)
      .curve(d3.curveLinearClosed);

    // Initial state polygon (drawn at level=0 for animated scale entrance)
    const initialData = data.map(d => ({ ...d, value: 0 }));

    // Append glowing radar fill path
    const polygonPath = g.append('path')
      .datum(initialData)
      .attr('d', radarLine)
      .style('fill', 'url(#radarGradient)')
      .style('stroke', skillColor)
      .style('stroke-width', '1.5')
      .style('filter', 'url(#radarGlow)')
      .style('opacity', '0.9');

    // Animate the path to actual proficiency dimensions smoothly using D3 transitions
    polygonPath.transition()
      .duration(600)
      .ease(d3.easeCubicOut)
      .attr('d', radarLine(data) || '');

    // Draw active diagnostic dots at dimension coordinates
    data.forEach((d, i) => {
      const dotX = rScale(d.value) * Math.sin(i * angleSlice);
      const dotY = -rScale(d.value) * Math.cos(i * angleSlice);

      const dot = g.append('circle')
        .attr('cx', 0)
        .attr('cy', 0)
        .attr('r', 3.5)
        .style('fill', skillColor)
        .style('stroke', '#0B0F14')
        .style('stroke-width', '1')
        .attr('class', 'radar-node')
        .style('filter', 'url(#radarGlow)');

      dot.transition()
        .duration(600)
        .ease(d3.easeCubicOut)
        .attr('cx', dotX)
        .attr('cy', dotY);

      // Simple interactive mouse hover overlays for detailed node diagnostics
      dot.append('title')
        .text(`${d.axis}: ${d.value}%`);
    });

  }, [skill]);

  return (
    <div className="flex flex-col items-center justify-center py-2 relative" ref={containerRef}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#00E5FF]/2 rounded-full blur-2xl pointer-events-none" />
      <svg ref={svgRef} className="relative z-10 transition-transform duration-300 hover:scale-102" />
    </div>
  );
}
