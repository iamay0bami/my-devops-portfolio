'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, ChevronDown, ChevronUp, BookOpen } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Automated Cloud Infrastructure Deployment with Terraform and Ansible',
    description: 'Complete IaC workflow where Terraform provisions cloud resources and dynamically triggers Ansible playbooks. Automated setup of React + FastAPI + PostgreSQL stack with Prometheus-Grafana monitoring.',
    tech: ['Terraform', 'Ansible', 'Docker Compose', 'Traefik', 'Prometheus', 'Grafana', 'React', 'FastAPI', 'PostgreSQL'],
    github: 'https://github.com/iamay0bami/cv-challenge-phase2',
    article: 'https://ayobamidevops.hashnode.dev/beyond-the-manual-click-building-a-one-touch-cloud-infrastructure-with-terraform-and-ansible',
    period: 'January 2026',
  },
  {
    id: 2,
    title: 'DevSecOps Pipeline with Kubernetes Monitoring',
    description: 'Robust CI/CD pipeline with Jenkins orchestration and ArgoCD delivery. Integrated SonarQube for static analysis, Trivy for vulnerability scanning, and Prometheus-Grafana for cluster monitoring.',
    tech: ['Jenkins', 'ArgoCD', 'Kubernetes', 'SonarQube', 'Trivy', 'Prometheus', 'Grafana', 'Docker'],
    github: 'https://github.com/iamay0bami/Boardgame-Project',
    article: 'https://ayobamidevops.hashnode.dev/building-an-end-to-end-devops-pipeline-from-code-to-kubernetes-monitoring',
    period: 'December 2025 - January 2026',
  },
  {
    id: 3,
    title: 'End-to-End GitOps Deployment on AKS',
    description: 'Full GitOps workflow for 3-tier microservice voting application on Azure Kubernetes Service. Infrastructure provisioned with Terraform, CI with Azure DevOps, and CD with ArgoCD.',
    tech: ['AKS', 'Terraform', 'Azure DevOps', 'ArgoCD', 'Helm', 'Azure Container Registry', 'Kubernetes'],
    github: 'https://github.com/iamay0bami/k8s-votinapp-cicd',
    article: 'https://ayobamidevops.hashnode.dev/end-to-end-gitops-deployment-of-a-3-tier-microservice-voting-app-on-aks-using-azure-devops-and-argocd',
    period: 'December 2024 - December 2025',
  },
  {
    id: 4,
    title: 'FastAPI & React Microservices Deployment',
    description: 'Containerized FastAPI backend and React frontend with reverse-proxy routing. Observability pipeline using Prometheus, Grafana, Loki, and Promtail for centralized logging.',
    tech: ['FastAPI', 'React', 'Traefik', 'Nginx', 'Prometheus', 'Grafana', 'Loki', 'Promtail', 'PostgreSQL', 'Docker Compose'],
    github: 'https://github.com/iamay0bami/cv-challenge01-fastapi-react',
    article: 'https://ayobamidevops.hashnode.dev/deploying-a-full-stack-fastapi-react-app-with-docker-prometheus-grafana-loki-and-nginx',
    period: 'August 2025 - October 2025',
  },
]

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [showArchitecture, setShowArchitecture] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="bg-slate-50 dark:bg-slate-800/50 rounded-lg border-2 border-slate-200 dark:border-slate-700 overflow-hidden hover:border-teal-500 dark:hover:border-teal-500 transition-all duration-300"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white pr-4">
            {project.title}
          </h3>
          <div className="flex-shrink-0 flex items-center space-x-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-500 transition-colors"
              aria-label="View on GitHub"
              title="View on GitHub"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <p className="text-sm font-mono text-slate-500 dark:text-slate-400 mb-3">
          {project.period}
        </p>
        
        <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-white dark:bg-slate-900 text-xs font-mono text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={project.article}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Article</span>
          </a>
          
          <button
            onClick={() => setShowArchitecture(!showArchitecture)}
            className="inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium text-teal-600 dark:text-teal-500 hover:text-teal-700 dark:hover:text-teal-400 border border-teal-600 dark:border-teal-500 rounded-lg transition-colors"
          >
            <span>View Architecture</span>
            {showArchitecture ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {showArchitecture && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="border-t border-slate-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900"
        >
          <ArchitectureDiagram projectId={project.id} />
        </motion.div>
      )}
    </motion.div>
  )
}

function ArchitectureDiagram({ projectId }: { projectId: number }) {
  // Different architecture diagrams for each project
  const diagrams = {
    1: <TerraformAnsibleDiagram />,
    2: <DevSecOpsDiagram />,
    3: <AKSGitOpsDiagram />,
    4: <MicroservicesDiagram />,
  }

  return diagrams[projectId as keyof typeof diagrams] || null
}

function TerraformAnsibleDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox="0 0 800 400" className="w-full h-auto text-slate-700 dark:text-slate-300">
        {/* Developer */}
        <rect x="50" y="150" width="120" height="60" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="110" y="185" textAnchor="middle" className="text-sm font-mono fill-current">Developer</text>
        
        {/* Arrow to Terraform */}
        <path d="M170 180 L230 180" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <text x="200" y="170" textAnchor="middle" className="text-xs fill-current">terraform apply</text>
        
        {/* Terraform */}
        <rect x="230" y="150" width="120" height="60" fill="#14b8a6" fillOpacity="0.1" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="290" y="185" textAnchor="middle" className="text-sm font-mono fill-current">Terraform</text>
        
        {/* Arrow to Cloud */}
        <path d="M350 180 L410 180" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <text x="380" y="170" textAnchor="middle" className="text-xs fill-current">provision</text>
        
        {/* Cloud Resources */}
        <rect x="410" y="120" width="140" height="120" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" rx="4" />
        <text x="480" y="145" textAnchor="middle" className="text-sm font-semibold fill-current">Cloud Resources</text>
        <rect x="430" y="160" width="100" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="480" y="180" textAnchor="middle" className="text-xs fill-current">VM Instances</text>
        <rect x="430" y="200" width="100" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="480" y="220" textAnchor="middle" className="text-xs fill-current">Network</text>
        
        {/* Arrow to Ansible */}
        <path d="M290 210 L290 280 L230 280" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <text x="260" y="270" textAnchor="middle" className="text-xs fill-current">trigger</text>
        
        {/* Ansible */}
        <rect x="50" y="260" width="180" height="60" fill="#14b8a6" fillOpacity="0.1" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="140" y="295" textAnchor="middle" className="text-sm font-mono fill-current">Ansible Playbooks</text>
        
        {/* Arrow to Docker */}
        <path d="M230 290 L410 200" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <text x="320" y="250" textAnchor="middle" className="text-xs fill-current">configure</text>
        
        {/* Docker Stack */}
        <rect x="590" y="90" width="170" height="220" fill="none" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="675" y="115" textAnchor="middle" className="text-sm font-semibold fill-current">Docker Services</text>
        
        <rect x="610" y="130" width="130" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="675" y="150" textAnchor="middle" className="text-xs fill-current">React Frontend</text>
        
        <rect x="610" y="170" width="130" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="675" y="190" textAnchor="middle" className="text-xs fill-current">FastAPI Backend</text>
        
        <rect x="610" y="210" width="130" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="675" y="230" textAnchor="middle" className="text-xs fill-current">PostgreSQL</text>
        
        <rect x="610" y="250" width="130" height="25" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="675" y="267" textAnchor="middle" className="text-xs fill-current">Prometheus</text>
        
        <rect x="610" y="280" width="130" height="25" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="675" y="297" textAnchor="middle" className="text-xs fill-current">Grafana</text>
        
        {/* Arrow from Cloud to Docker */}
        <path d="M550 180 L590 180" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead)" />
        
        {/* Arrow definitions */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="currentColor" />
          </marker>
        </defs>
      </svg>
    </div>
  )
}

function DevSecOpsDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox="0 0 900 350" className="w-full h-auto text-slate-700 dark:text-slate-300">
        {/* Git Commit */}
        <rect x="30" y="150" width="100" height="50" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="80" y="180" textAnchor="middle" className="text-sm font-mono fill-current">Git Commit</text>
        
        {/* Arrow to Jenkins */}
        <path d="M130 175 L180 175" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead2)" />
        
        {/* Jenkins CI */}
        <rect x="180" y="50" width="140" height="250" fill="#14b8a6" fillOpacity="0.1" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="250" y="75" textAnchor="middle" className="text-sm font-semibold fill-current">Jenkins Pipeline</text>
        
        <rect x="200" y="95" width="100" height="35" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="250" y="117" textAnchor="middle" className="text-xs fill-current">Code Checkout</text>
        
        <rect x="200" y="140" width="100" height="35" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="250" y="162" textAnchor="middle" className="text-xs fill-current">SonarQube Scan</text>
        
        <rect x="200" y="185" width="100" height="35" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="250" y="207" textAnchor="middle" className="text-xs fill-current">Docker Build</text>
        
        <rect x="200" y="230" width="100" height="35" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="250" y="252" textAnchor="middle" className="text-xs fill-current">Trivy Scan</text>
        
        <rect x="200" y="275" width="100" height="25" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="250" y="292" textAnchor="middle" className="text-xs fill-current">Push to Registry</text>
        
        {/* Arrow to Registry */}
        <path d="M320 210 L380 210" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead2)" />
        
        {/* Container Registry */}
        <rect x="380" y="180" width="120" height="60" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="440" y="205" textAnchor="middle" className="text-sm font-mono fill-current">Container</text>
        <text x="440" y="225" textAnchor="middle" className="text-sm font-mono fill-current">Registry</text>
        
        {/* Arrow to ArgoCD */}
        <path d="M500 210 L560 210" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead2)" />
        <text x="530" y="200" textAnchor="middle" className="text-xs fill-current">pull</text>
        
        {/* ArgoCD */}
        <rect x="560" y="180" width="100" height="60" fill="#14b8a6" fillOpacity="0.1" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="610" y="215" textAnchor="middle" className="text-sm font-mono fill-current">ArgoCD</text>
        
        {/* Arrow to K8s */}
        <path d="M660 210 L710 210" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead2)" />
        <text x="685" y="200" textAnchor="middle" className="text-xs fill-current">deploy</text>
        
        {/* Kubernetes Cluster */}
        <rect x="710" y="120" width="150" height="180" fill="none" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="785" y="145" textAnchor="middle" className="text-sm font-semibold fill-current">Kubernetes</text>
        
        <rect x="730" y="160" width="110" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="785" y="180" textAnchor="middle" className="text-xs fill-current">Application Pods</text>
        
        <rect x="730" y="200" width="110" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="785" y="220" textAnchor="middle" className="text-xs fill-current">Prometheus</text>
        
        <rect x="730" y="240" width="110" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="785" y="260" textAnchor="middle" className="text-xs fill-current">Grafana</text>
        
        {/* Monitoring Arrow */}
        <path d="M785 280 L785 310 L610 310 L610 240" stroke="#14b8a6" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowhead-teal)" />
        <text x="700" y="325" textAnchor="middle" className="text-xs fill-teal-600">metrics</text>
        
        {/* Arrow definitions */}
        <defs>
          <marker id="arrowhead2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="currentColor" />
          </marker>
          <marker id="arrowhead-teal" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#14b8a6" />
          </marker>
        </defs>
      </svg>
    </div>
  )
}

function AKSGitOpsDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox="0 0 850 380" className="w-full h-auto text-slate-700 dark:text-slate-300">
        {/* Terraform */}
        <rect x="30" y="80" width="120" height="60" fill="#14b8a6" fillOpacity="0.1" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="90" y="115" textAnchor="middle" className="text-sm font-mono fill-current">Terraform</text>
        
        {/* Arrow to Azure */}
        <path d="M150 110 L200 110" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead3)" />
        <text x="175" y="100" textAnchor="middle" className="text-xs fill-current">provision</text>
        
        {/* Azure Cloud */}
        <rect x="200" y="40" width="250" height="200" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" rx="4" />
        <text x="325" y="65" textAnchor="middle" className="text-sm font-semibold fill-current">Microsoft Azure</text>
        
        {/* AKS Cluster */}
        <rect x="220" y="80" width="210" height="140" fill="none" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="325" y="105" textAnchor="middle" className="text-sm font-semibold fill-current">AKS Cluster</text>
        
        <rect x="240" y="120" width="80" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="280" y="140" textAnchor="middle" className="text-xs fill-current">Frontend</text>
        
        <rect x="330" y="120" width="80" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="370" y="140" textAnchor="middle" className="text-xs fill-current">Backend</text>
        
        <rect x="240" y="160" width="80" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="280" y="180" textAnchor="middle" className="text-xs fill-current">Worker</text>
        
        <rect x="330" y="160" width="80" height="30" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="370" y="180" textAnchor="middle" className="text-xs fill-current">Database</text>
        
        {/* ACR */}
        <rect x="220" y="265" width="100" height="50" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="270" y="287" textAnchor="middle" className="text-xs font-mono fill-current">Azure Container</text>
        <text x="270" y="302" textAnchor="middle" className="text-xs font-mono fill-current">Registry</text>
        
        {/* Arrow from ACR to AKS */}
        <path d="M270 265 L270 220" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead3)" />
        
        {/* Azure DevOps */}
        <rect x="30" y="180" width="120" height="80" fill="#14b8a6" fillOpacity="0.1" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="90" y="210" textAnchor="middle" className="text-sm font-semibold fill-current">Azure DevOps</text>
        <rect x="50" y="225" width="80" height="25" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="90" y="242" textAnchor="middle" className="text-xs fill-current">CI Pipeline</text>
        
        {/* Arrow from DevOps to ACR */}
        <path d="M150 235 L220 280" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead3)" />
        <text x="180" y="250" textAnchor="middle" className="text-xs fill-current">push images</text>
        
        {/* Git Repo */}
        <rect x="30" y="300" width="120" height="50" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="90" y="330" textAnchor="middle" className="text-sm font-mono fill-current">Git Repository</text>
        
        {/* Arrow from Git to DevOps */}
        <path d="M90 300 L90 260" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead3)" />
        
        {/* ArgoCD */}
        <rect x="520" y="140" width="100" height="60" fill="#14b8a6" fillOpacity="0.1" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="570" y="175" textAnchor="middle" className="text-sm font-mono fill-current">ArgoCD</text>
        
        {/* Arrow from ArgoCD to AKS */}
        <path d="M520 170 L430 150" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead3)" />
        <text x="480" y="155" textAnchor="middle" className="text-xs fill-current">sync</text>
        
        {/* Helm Repo */}
        <rect x="680" y="150" width="120" height="50" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="740" y="175" textAnchor="middle" className="text-xs font-mono fill-current">Helm Chart</text>
        <text x="740" y="190" textAnchor="middle" className="text-xs font-mono fill-current">Repository</text>
        
        {/* Arrow from Helm to ArgoCD */}
        <path d="M680 175 L620 175" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead3)" />
        <text x="650" y="165" textAnchor="middle" className="text-xs fill-current">watch</text>
        
        {/* Arrow definitions */}
        <defs>
          <marker id="arrowhead3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="currentColor" />
          </marker>
        </defs>
      </svg>
    </div>
  )
}

function MicroservicesDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox="0 0 750 400" className="w-full h-auto text-slate-700 dark:text-slate-300">
        {/* User */}
        <rect x="30" y="170" width="80" height="50" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="70" y="200" textAnchor="middle" className="text-sm font-mono fill-current">User</text>
        
        {/* Arrow to Reverse Proxy */}
        <path d="M110 195 L170 195" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead4)" />
        
        {/* Reverse Proxy */}
        <rect x="170" y="160" width="120" height="70" fill="#14b8a6" fillOpacity="0.1" stroke="#14b8a6" strokeWidth="2" rx="4" />
        <text x="230" y="190" textAnchor="middle" className="text-sm font-semibold fill-current">Traefik/</text>
        <text x="230" y="210" textAnchor="middle" className="text-sm font-semibold fill-current">Nginx</text>
        
        {/* Arrow to Frontend */}
        <path d="M290 175 L350 120" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead4)" />
        <text x="310" y="140" textAnchor="middle" className="text-xs fill-current">/</text>
        
        {/* Frontend */}
        <rect x="350" y="80" width="120" height="60" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="410" y="105" textAnchor="middle" className="text-sm font-mono fill-current">React</text>
        <text x="410" y="125" textAnchor="middle" className="text-sm font-mono fill-current">Frontend</text>
        
        {/* Arrow to Backend */}
        <path d="M290 205 L350 205" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead4)" />
        <text x="310" y="195" textAnchor="middle" className="text-xs fill-current">/api, /docs</text>
        
        {/* Backend */}
        <rect x="350" y="175" width="120" height="60" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="410" y="200" textAnchor="middle" className="text-sm font-mono fill-current">FastAPI</text>
        <text x="410" y="220" textAnchor="middle" className="text-sm font-mono fill-current">Backend</text>
        
        {/* Arrow to Database */}
        <path d="M470 205 L530 205" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead4)" />
        
        {/* Database */}
        <rect x="530" y="175" width="100" height="60" fill="none" stroke="currentColor" strokeWidth="2" rx="4" />
        <text x="580" y="200" textAnchor="middle" className="text-sm font-mono fill-current">PostgreSQL</text>
        <text x="580" y="220" textAnchor="middle" className="text-xs fill-current">+ Adminer</text>
        
        {/* Monitoring Stack */}
        <rect x="350" y="280" width="280" height="90" fill="none" stroke="#14b8a6" strokeWidth="2" strokeDasharray="5,5" rx="4" />
        <text x="490" y="305" textAnchor="middle" className="text-sm font-semibold fill-current">Observability Stack</text>
        
        <rect x="370" y="320" width="90" height="35" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="415" y="342" textAnchor="middle" className="text-xs fill-current">Prometheus</text>
        
        <rect x="470" y="320" width="70" height="35" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="505" y="342" textAnchor="middle" className="text-xs fill-current">Grafana</text>
        
        <rect x="550" y="320" width="65" height="35" fill="none" stroke="currentColor" strokeWidth="1" rx="2" />
        <text x="582" y="335" textAnchor="middle" className="text-xs fill-current">Loki +</text>
        <text x="582" y="348" textAnchor="middle" className="text-xs fill-current">Promtail</text>
        
        {/* Arrow to Monitoring from Proxy */}
        <path d="M230 230 L230 280 L360 280" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead4)" />
        <text x="280" y="270" textAnchor="middle" className="text-xs fill-current">/grafana, /prometheus</text>
        
        {/* Metrics Collection Arrows */}
        <path d="M410 235 L410 280" stroke="#14b8a6" strokeWidth="2" strokeDasharray="3,3" markerEnd="url(#arrowhead-teal4)" />
        <path d="M580 235 L580 280" stroke="#14b8a6" strokeWidth="2" strokeDasharray="3,3" markerEnd="url(#arrowhead-teal4)" />
        
        <text x="345" y="260" textAnchor="end" className="text-xs fill-teal-600">metrics & logs</text>
        
        {/* Arrow definitions */}
        <defs>
          <marker id="arrowhead4" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="currentColor" />
          </marker>
          <marker id="arrowhead-teal4" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#14b8a6" />
          </marker>
        </defs>
      </svg>
    </div>
  )
}

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" ref={ref} className="py-20 sm:py-32 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-12">
            Featured Projects
          </h2>
          
          <div className="grid gap-8 mb-16">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* CI/CD Pipeline Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-16 p-8 bg-white dark:bg-slate-900 rounded-lg border-2 border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
              Typical CI/CD Pipeline Flow
            </h3>
            
            <div className="overflow-x-auto pb-4">
              <div className="flex items-center justify-center space-x-4 min-w-max font-mono text-sm">
                {[
                  { label: 'Commit', icon: '📝' },
                  { label: 'CI', icon: '⚙️' },
                  { label: 'Build', icon: '🔨' },
                  { label: 'Registry', icon: '📦' },
                  { label: 'CD', icon: '🚀' },
                  { label: 'Cluster', icon: '☸️' },
                  { label: 'Monitor', icon: '📊' },
                ].map((step, index) => (
                  <div key={step.label} className="flex items-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                      className="flex flex-col items-center"
                    >
                      <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-lg border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center text-3xl mb-2 hover:border-teal-500 dark:hover:border-teal-500 transition-colors">
                        {step.icon}
                      </div>
                      <span className="text-slate-700 dark:text-slate-300">{step.label}</span>
                    </motion.div>
                    
                    {index < 6 && (
                      <svg className="w-12 h-6 mx-2 text-teal-600" viewBox="0 0 48 24">
                        <motion.path
                          d="M0 12 L48 12"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray="4,4"
                          initial={{ pathLength: 0 }}
                          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                          transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                        />
                        <motion.path
                          d="M36 8 L48 12 L36 16"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ delay: 1 + index * 0.1 }}
                        />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
