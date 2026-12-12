import { Atom, Calculator, Code2, Figma, Sparkles, Terminal } from 'lucide-react'
import type { Visual } from '../data/portfolioData'

export function ProjectVisual({ visual }: { visual: Visual }) {
  const icons = { design: Figma, python: Terminal, react: Atom, interactive: Sparkles, calculator: Calculator }
  const Icon = icons[visual]
  const background = visual === 'calculator' ? 'python' : visual

  return (
    <div className={`project-visual visual-${background}`} aria-hidden="true">
      {visual === 'design' && (
        <div className="mock-design">
          <div className="mock-top"><b>IOA / ITC</b><i /><i /></div>
          <div className="mock-content"><div><small>SÃO LUÍS</small><strong>Pós-graduação<br />em Odontologia</strong><span /></div><div className="mock-design-image"><span /></div></div>
        </div>
      )}
      {visual === 'python' && (
        <div className="mock-terminal">
          <div className="mock-top"><span className="traffic-lights"><i /><i /><i /></span><span>inventario.py</span></div>
          <div><b>def</b> <em>validar</em>(arquivo):<br />&nbsp;&nbsp;registros = ler(arquivo)<br />&nbsp;&nbsp;<b>return</b> processar(registros)<br /><span className="mock-comment"># Registros validados</span></div>
        </div>
      )}
      {visual === 'calculator' && (
        <div className="mock-terminal">
          <div className="mock-top"><span className="traffic-lights"><i /><i /><i /></span><span>Calculadora científica</span></div>
          <div>&gt; <em>math.sqrt</em>(81)<br />9.0<br /><br />&gt; <em>math.factorial</em>(5)<br />120</div>
        </div>
      )}
      {visual === 'react' && (
        <div className="mock-react"><span>&lt;App /&gt;</span><div><span>&lt;Header /&gt;</span><span>&lt;Cards /&gt;</span><span>&lt;Footer /&gt;</span></div></div>
      )}
      {visual === 'interactive' && (
        <div className="mock-interactive"><span>PT / EN</span><Code2 size={36} /><i /><i /><i /><i /></div>
      )}
      <span className="visual-icon"><Icon size={19} /></span>
    </div>
  )
}
